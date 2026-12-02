import * as React from 'react';
import { Link } from 'react-router-dom';
import { formatArticleDate } from '../lib/formatDate'; // we'll create this helper
import { readingMinutes } from '../content/insights';

export interface ArticleCardProps {
  article: any; // Article type
  level: 'h2' | 'h3';
}

export default function ArticleCard({ article, level }: ArticleCardProps) {
  const { slug, title, description, date } = article;
  const Heading = level as any;
  const formattedDate = formatArticleDate(date);
  const minutes = readingMinutes(article);
  return (
    <div className="card article-card">
      <time dateTime={date}>{formattedDate}</time>
      <Heading className="article-card-title">
        <Link to={`/insights/${slug}`}>{title}</Link>
      </Heading>
      <p>{description}</p>
      <p>{minutes} min read</p>
    </div>
  );
}
