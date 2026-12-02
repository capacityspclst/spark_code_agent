import * as React from 'react';
import { Link } from 'react-router-dom';
import type { Block } from '../content/insights';

function renderTextWithLinks(text: string) {
  const parts: React.ReactNode[] = [];
  const regex = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const [full, linkText, linkPath] = match;
    const index = match.index;
    if (index > lastIndex) {
      parts.push(text.substring(lastIndex, index));
    }
    parts.push(
      <Link key={linkPath + index} to={linkPath}>
        {linkText}
      </Link>,
    );
    lastIndex = index + full.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  return parts;
}

export default function ArticleBody({ body }: { body: Block[] }) {
  return (
    <div className="article-body">
      {body.map((block, i) => {
        if (block.type === 'h2') {
          return <h2 key={i}>{block.text}</h2>;
        }
        if (block.type === 'p') {
          return <p key={i}>{renderTextWithLinks(block.text)}</p>;
        }
        if (block.type === 'ul') {
          return (
            <ul key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{renderTextWithLinks(item)}</li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}
