import * as React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArticle, ARTICLES, readingMinutes, formatArticleDate } from '../content/insights';
import ArticleBody from '../components/ArticleBody';
import CtaBand from '../components/CtaBand';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import NotFoundPage from './NotFoundPage';

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticle(slug) : undefined;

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
      <section className="section article-section">
        <div className="article-column">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link to="/">Home</Link>
            {' / '}
            <Link to="/insights">Insights</Link>
            {' / '}
            <span aria-current="page">{article.title}</span>
          </nav>
          <h1 className="article-title">{article.title}</h1>
          <p className="byline muted">
            {`By John Platais · ${formattedDate} · ${minutes} min read`}
          </p>
          <ArticleBody body={article.body} />
          <div className="more-insights">
            <h2>More insights</h2>
            <ul>
              {otherArticles.map((a) => (
                <li key={a.slug}>
                  <Link to={`/insights/${a.slug}`}>{a.title}</Link>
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
