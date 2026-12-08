import * as React from 'react';
import { DataGridMotif } from '../components/Motifs';
import { IconTile } from '../components/Icons';
import type { IconName } from '../components/Icons';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../lib/useDocumentTitle';
import { COURSES, filterCourses, COURSE_FILTERS, AUDIENCES, TRAINING_LEAD, TRAINING_APPROACH } from '../content/courses';
import { HeroArt } from '../components/Illustrations';
import ContactBand from '../components/ContactBand';

const FORMAT_ICONS: Record<string, IconName> = {
  'Half-day briefing': 'briefcase',
  '1-day workshop': 'users',
  'Multi-week bootcamp': 'code',
};

export default function TrainingPage() {
  const { pathname } = useLocation();
  useDocumentTitle(pathname);
  const [filter, setFilter] = React.useState<'All' | typeof AUDIENCES[number]>('All');

  const filtered = React.useMemo(() => filterCourses(COURSES, filter), [filter]);
  const noun = filtered.length === 1 ? 'course' : 'courses';

  return (
    <div className="training-page">
      <section className="training-banner">
        <DataGridMotif className="band-motif" />
        <div className="container page-hero__grid">
          <div className="banner-text">
            <p className="eyebrow">Courses</p>
            <h1>Training</h1>
            <p className="lead">{TRAINING_LEAD}</p>
          </div>
          <HeroArt name="training" />
        </div>
      </section>
      <section className="section section-alt" aria-labelledby="training-approach-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{TRAINING_APPROACH.eyebrow}</p>
            <h2 id="training-approach-title">{TRAINING_APPROACH.heading}</h2>
          </div>
          <ul className="training-approach">
            {TRAINING_APPROACH.points.map((pt) => (
              <li key={pt.title} className="training-approach__item">
                <IconTile name={pt.icon as IconName} />
                <h3>{pt.title}</h3>
                <p>{pt.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="container section">
        <div className="section-head">
          <h2>{TRAINING_APPROACH.catalogHeading}</h2>
          <p className="section-head__intro">{TRAINING_APPROACH.catalogIntro}</p>
        </div>
        <div className="filter-bar" role="group" aria-label="Filter courses by audience">
          {COURSE_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f as any)}
              aria-pressed={filter === f ? 'true' : 'false'}
              className={filter === f ? 'filter-selected' : ''}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="course-count" role="status">
          {filter === 'All'
            ? `Showing ${filtered.length} ${noun}`
            : `Showing ${filtered.length} ${noun} for ${filter}`}
        </div>
        {filtered.length === 0 && (
          <div className="empty-state">
            <p>No courses for this audience yet.</p>
            <button type="button" className="btn btn-secondary" onClick={() => setFilter('All')}>
              Show all courses
            </button>
          </div>
        )}
        <div className="course-grid">
          {filtered.map((c) => (
            <div key={c.id} className="card course-card">
              <IconTile name={FORMAT_ICONS[c.format]} />
              <div className="course-header">
                <span className="audience-chip">{c.audience}</span>
                <span className="format">{c.format}</span>
              </div>
              <h3>{c.title}</h3>
              <div className="meta">
                <span className="duration">{c.duration}</span>
              </div>
              <hr />
              <div className="learn-section">
                <p className="learn-title">You will learn</p>
                <ul>
                  {c.learn.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <ContactBand
        heading="Plan training for your team."
        text="Tell us who is in the room and what they need to do with AI. We will design the training around them."
        label="Ask about training"
        secondary={{ label: 'Build an AI skill, free', to: '/tools/skill-builder' }}
      />
    </div>
  );
}
