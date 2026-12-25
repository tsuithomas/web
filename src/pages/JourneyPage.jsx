import { useMemo, useState } from 'react';
import { journeyEntries } from '../data/journey';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MapPinIcon } from '../components/Icons';
import '../styles/journey.css';

const CATEGORIES = ['All', 'Experience', 'Education', 'Milestone'];

export function JourneyPage() {
  useDocumentTitle('Journey');

  const [category, setCategory] = useState('All');
  const [newestFirst, setNewestFirst] = useState(true);

  const visibleEntries = useMemo(() => {
    const filtered =
      category === 'All'
        ? journeyEntries
        : journeyEntries.filter((entry) => entry.category === category);
    return newestFirst ? [...filtered].reverse() : filtered;
  }, [category, newestFirst]);

  return (
    <div className="page-enter">
      <header className="page-header">
        <div className="container container--narrow">
          <div className="page-header__inner">
            <span className="eyebrow">Timeline</span>
            <h1 className="page-header__title">My Journey</h1>
            <p className="page-header__subtitle">
              Key milestones, education, and early career experiences that have shaped who I am
              today.
            </p>
          </div>
        </div>
      </header>

      <section className="container container--narrow" aria-label="Life and career timeline">
        <div className="journey-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter milestones by category">
            {CATEGORIES.map((item) => {
              const active = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  id={`journey-filter-${item.toLowerCase()}`}
                  className={`filter-tab${active ? ' filter-tab--active' : ''}`}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            id="journey-order-toggle"
            className="toggle-all-btn"
            onClick={() => setNewestFirst((prev) => !prev)}
          >
            Order: {newestFirst ? 'Newest First' : 'Oldest First'}
          </button>
        </div>

        <ol className="journey-timeline">
          {visibleEntries.map((entry) => {
            const categoryClass = entry.category.toLowerCase();
            return (
              <li key={entry.id} className="timeline-item">
                <span
                  className={`timeline-item__marker timeline-item__marker--${categoryClass}`}
                  aria-hidden="true"
                />
                <article className="timeline-card">
                  <div className="timeline-card__meta">
                    <time className="timeline-card__date">{entry.date}</time>
                    <span className={`timeline-badge timeline-badge--${categoryClass}`}>
                      {entry.category}
                    </span>
                  </div>
                  <h2 className="timeline-card__title">{entry.title}</h2>
                  <p className="timeline-card__content">{entry.content}</p>
                  <div className="timeline-card__location">
                    <MapPinIcon size={14} />
                    <span>{entry.location}</span>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
