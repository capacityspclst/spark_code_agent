import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticle, ARTICLES, readingMinutes } from '../content/insights';
import { formatArticleDate } from '../lib/formatDate';
import ArticleBody from '../components/ArticleBody';
import CtaBand from '../components/CtaBand';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFoundPage from './NotFoundPage';
import { NAV_LINKS, CTA } from '../content/site';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;

  // useDocumentTitle for SEO titles
  const title = article ? `${article.title} | The Bayes Group` : '';
  const pathname = article ? `/insights/${slug}` : '/404';
  useDocumentTitle(pathname);

  if (!article) {
    return <NotFoundPage />;
  }

  const formattedDate = formatArticleDate(article.date);
  const minutes = readingMinutes(article);

  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="article-page">
      <section className="section" aria-label="Breadcrumb">
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          <ol className="breadcrumb-list" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <li><Link to="/">Home</Link></li>
            <li>/</li>
            <li><Link to="/insights">Insights</Link></li>
            <li>/</li>
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>
      </section>
      <section className="section" aria-label="Article content">
        <div className="container" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h1>{article.title}</h1>
          <p className="byline muted">
            By John Platais · {formattedDate} · {minutes} min read
          </p>
          <ArticleBody body={article.body} />
          <h2>More insights</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {otherArticles.map((a) => (
              <li key={a.slug} style={{ marginBottom: '16px' }}>
                <Link to={`/insights/${a.slug}`}>{a.title}</Link>
                <div className="muted" style={{ fontSize: '0.875rem' }}>{formatArticleDate(a.date)}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
