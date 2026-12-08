#!/usr/bin/env python3
"""End-to-end check of the starter kits in a real Langflow, with a local Ollama model.

Imports each kit the way a visitor would (Langflow's upload endpoint, as its Upload button does), runs it on
the kit's sample message and checks the answer: the JSON kits must return parseable JSON with the right keys.
Run before changing the base flow or a kit's instructions:

    KITS_EXPORT_DIR=/tmp/kits npx jest __tests__/acceptance/starter-kits.test.ts   # writes the five ZIPs
    LANGFLOW_URL=http://127.0.0.1:7861 OLLAMA_URL=http://ollama:11434 OLLAMA_MODEL=qwen2.5:3b \
        python3 scripts/check-starter-kits.py /tmp/kits

OLLAMA_URL is as Langflow sees it (a container name if both run on one Docker network).
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.request
import uuid
import zipfile
from pathlib import Path

URL = os.environ.get("LANGFLOW_URL", "http://127.0.0.1:7861").rstrip("/")
OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://ollama:11434")
MODEL = os.environ.get("OLLAMA_MODEL", "qwen2.5:3b")
JSON_KEYS = {
    "invoice-extractor": ["vendor_name", "invoice_number", "invoice_date", "due_date", "currency", "subtotal", "tax", "total"],
    "ticket-triage": ["category", "priority", "summary", "needs_human", "draft_reply"],
}


def request(method: str, path: str, token: str, body: bytes | None = None, ctype: str = "application/json") -> dict:
    req = urllib.request.Request(URL + path, data=body, method=method, headers={"Authorization": f"Bearer {token}", "Content-Type": ctype})
    try:
        with urllib.request.urlopen(req, timeout=int(os.environ.get("RUN_TIMEOUT", "600"))) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        return {"error": e.code, "detail": e.read().decode()[:2000]}


def upload(token: str, name: str, data: bytes) -> dict:
    boundary = uuid.uuid4().hex
    body = (
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{name}\"\r\nContent-Type: application/json\r\n\r\n".encode()
        + data
        + f"\r\n--{boundary}--\r\n".encode()
    )
    return request("POST", "/api/v1/flows/upload/", token, body, f"multipart/form-data; boundary={boundary}")


def main(folder: str) -> int:
    with urllib.request.urlopen(URL + "/api/v1/auto_login", timeout=30) as r:
        token = json.load(r)["access_token"]
    failures = 0
    for zpath in sorted(Path(folder).glob("*.zip")):
        kit = zpath.stem
        with zipfile.ZipFile(zpath) as z:
            assert z.testzip() is None, f"{kit}: corrupt zip"
            flow_bytes = z.read(f"{kit}/{kit}.json")
            sample = next(n for n in json.loads(flow_bytes)["data"]["nodes"] if n["data"].get("type") == "ChatInput")["data"]["node"]["template"]["input_value"]["value"]
        up = upload(token, f"{kit}.json", flow_bytes)
        if "error" in up:
            print(f"FAIL {kit}: import {up}")
            failures += 1
            continue
        flow = up[0] if isinstance(up, list) else up
        lm = next(n["id"] for n in flow["data"]["nodes"] if n["data"].get("type") == "LanguageModelComponent")
        tweaks = {lm: {"model": [{"name": MODEL, "provider": "Ollama", "metadata": {}}], "ollama_base_url": OLLAMA_URL, "temperature": 0}}
        run = request(
            "POST",
            f"/api/v1/run/{flow['id']}?stream=false",
            token,
            json.dumps({"input_value": sample, "input_type": "chat", "output_type": "chat", "tweaks": tweaks}).encode(),
        )
        if "error" in run:
            print(f"FAIL {kit}: run {run}")
            failures += 1
            continue
        text = run["outputs"][0]["outputs"][0]["results"]["message"]["text"]
        ok = True
        if kit in JSON_KEYS:
            cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", text.strip())
            try:
                got = json.loads(cleaned)
                ok = list(got.keys()) == JSON_KEYS[kit]
                if cleaned != text.strip():
                    print(f"NOTE {kit}: the model wrapped its JSON in a code fence")
            except json.JSONDecodeError:
                ok = False
        print(f"{'PASS' if ok else 'FAIL'} {kit} ({flow['id']})\n{text}\n")
        failures += 0 if ok else 1
    return failures


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "."))
