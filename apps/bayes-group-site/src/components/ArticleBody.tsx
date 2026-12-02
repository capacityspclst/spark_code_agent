import * as React from 'react';
import { Link } from 'react-router-dom';
import type { Block } from '../content/insights';

function renderTextWithLinks(text: string) {
  // Find [text](path) patterns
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
    <div className="article-body" style={{ maxWidth: '720px', margin: '0 auto' }}>
      {body.map((block, i) => {
        if (block.type === 'h2') {
          return (
            <h2 key={i} style={{ fontSize: '28px', lineHeight: '36px', fontWeight: 600 }}>
              {block.text}
            </h2>
          );
        }
        if (block.type === 'p') {
          return (
            <p key={i} style={{ marginBottom: '24px', fontSize: '1.0625rem', lineHeight: '1.6' }}>
              {renderTextWithLinks(block.text)}
            </p>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={i} style={{ paddingLeft: '24px', marginBottom: '24px' }}>
              {block.items.map((item, j) => (
                <li key={j} style={{ marginBottom: '8px' }}>
                  {renderTextWithLinks(item)}
                </li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}
