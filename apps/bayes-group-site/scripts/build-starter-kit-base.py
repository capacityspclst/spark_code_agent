#!/usr/bin/env python3
"""Build the base Langflow flow for the Studio starter kits (public/starter-kits/langflow-base.json).

The starter kits on /posterra/starter-kits are generated in the visitor's browser from this one file: the
browser sets the kit's name, instructions, sample input and notes, and nothing else. This script makes the
file from a running stock Langflow so that every node carries that version's exact component definition
and imports without "outdated component" warnings. Re-run it when the version Posterra Studio pins
(deploy/helm/loom/values.yaml in the Posterra repo) changes, then run the tests:

    docker run -d --name lf-kits -p 127.0.0.1:7861:7860 -e LANGFLOW_AUTO_LOGIN=true \
        -e LANGFLOW_SKIP_AUTH_AUTO_LOGIN=true -e DO_NOT_TRACK=true docker.io/langflowai/langflow:<version>
    LANGFLOW_URL=http://127.0.0.1:7861 python3 scripts/build-starter-kit-base.py

Layout and wiring come from Langflow's own "Basic Prompting" starter (Chat Input -> Language Model, with a
Prompt Template as the system message, -> Chat Output). Only built-in components are used, so the kits
run in plain open-source Langflow with any model provider, including a local Ollama.
"""

from __future__ import annotations

import copy
import json
import os
import urllib.request
from pathlib import Path

URL = os.environ.get("LANGFLOW_URL", "http://127.0.0.1:7861").rstrip("/")
OUT = Path(__file__).resolve().parent.parent / "public" / "starter-kits" / "langflow-base.json"


def call(path: str, token: str | None = None) -> object:
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    with urllib.request.urlopen(urllib.request.Request(URL + path, headers=headers), timeout=60) as r:
        return json.load(r)


def main() -> None:
    token = call("/api/v1/auto_login")["access_token"]  # type: ignore[index]
    version = call("/api/v1/version", token)["version"]  # type: ignore[index]
    catalog = call("/api/v1/all", token)
    starters = call("/api/v1/flows/basic_examples/", token)
    basic = next(f for f in starters if f["name"] == "Basic Prompting")  # type: ignore[union-attr]

    def component(kind: str) -> dict:
        for comps in catalog.values():  # type: ignore[union-attr]
            if isinstance(comps, dict) and kind in comps:
                return copy.deepcopy(comps[kind])
        raise SystemExit(f"{kind} is not in this Langflow's component catalog")

    data = copy.deepcopy(basic["data"])
    nodes = []
    for n in data["nodes"]:
        if n.get("type") == "noteNode":
            # Keep the two notes for their place on the canvas; the browser writes their text.
            n["data"]["node"].pop("i18n_key", None)
            n["data"]["node"]["description"] = ""
            nodes.append(n)
            continue
        kind = n["data"]["type"]
        fresh = component("Prompt Template" if kind == "Prompt" else kind)
        fresh["lf_version"] = version
        # Values the starter set that the kits keep: none. Every field starts at the component default.
        n["data"]["node"] = fresh
        nodes.append(n)
    data["nodes"] = nodes

    prompt = next(n for n in nodes if n["data"].get("type") == "Prompt")
    # {{name}} is a variable, single braces are literal text: kit instructions can show JSON shapes safely.
    prompt["data"]["node"]["template"]["use_double_brackets"]["value"] = True

    base = {
        "name": "",
        "description": "",
        "data": data,
        "is_component": False,
        "endpoint_name": None,
        "tags": ["starter-kit"],
        "last_tested_version": version,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(base, indent=1, ensure_ascii=False) + "\n")
    print(f"Wrote {OUT} for Langflow {version}: {len(nodes)} nodes, {len(data['edges'])} edges")


if __name__ == "__main__":
    main()
