import * as React from 'react';
import { Link } from 'react-router-dom';
import { formatArticleDate } from '../lib/formatDate'; // we'll create this helper
import { readingMinutes } from '../content/insights';

export interface ArticleCardProps {
  slug: string;
  title: string;
  description: string;
  date: string;
  level: 'h2' | 'h3';
}

export default function ArticleCard({ slug, title, description, date, level }: ArticleCardProps) {
  const Heading = level;
  const formattedDate = formatArticleDate(date);
  const minutes = readingMinutes({ slug, title, description, date, author: 'John Platais', body: [] });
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
