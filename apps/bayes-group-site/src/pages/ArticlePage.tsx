import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticle, ARTICLES, readingMinutes } from '../content/insights';
import { formatArticleDate } from '../lib/formatDate';
import ArticleBody from '../components/ArticleBody';
import CtaBand from '../components/CtaBand';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFoundPage from './NotFoundPage';
import { ArticleArt } from '../components/Illustrations';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;

  useDocumentTitle(article ? `/insights/${article.slug}` : '/404');

  if (!article) {
    return <NotFoundPage />;
  }

  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="article-page">
      <section className="section article-section">
        <div className="article-column">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link to="/insights">Insights</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{article.title}</span>
          </nav>
          <h1 className="article-title">{article.title}</h1>
          <p className="byline muted">
            {`By ${article.author} \u00b7 ${formatArticleDate(article.date)} \u00b7 ${readingMinutes(article)} min read`}
          </p>
          <ArticleArt slug={article.slug} />
          <ArticleBody body={article.body} />
          <div className="more-insights">
            <h2>More insights</h2>
            <ul>
              {otherArticles.map((a) => (
                <li key={a.slug}>
                  <Link to={`/insights/${a.slug}`}>{a.title}</Link>
                  <div className="muted small">{formatArticleDate(a.date)}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
