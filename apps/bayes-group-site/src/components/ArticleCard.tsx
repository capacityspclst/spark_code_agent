import * as React from 'react';
import { Link } from 'react-router-dom';
import { readingMinutes, formatArticleDate } from '../content/insights';
import type { Article } from '../content/insights';

export interface ArticleCardProps {
  article: Article;
  level?: 'h2' | 'h3';
}

export default function ArticleCard({ article, level = 'h2' }: ArticleCardProps) {
  const { slug, title, description, date } = article;
  const Heading = level;
  return (
    <div className="card article-card">
      <time className="article-card-date muted" dateTime={date}>{formatArticleDate(date)}</time>
      <Heading className="article-card-title">
        <Link to={`/insights/${slug}`}>{title}</Link>
      </Heading>
      <p className="article-card-desc">{description}</p>
      <p className="article-card-meta muted">{readingMinutes(article)} min read</p>
    </div>
  );
}
