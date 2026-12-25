import { FACULTY_META } from '../data/courses';
import { ChevronDownIcon, StarIcon } from './Icons';

export function CourseCard({ course, isOpen, onToggle }) {
  const tone = FACULTY_META[course.faculty]?.tone ?? 'stone';
  const panelId = `course-panel-${course.code.toLowerCase()}`;

  return (
    <article className={`course-card${isOpen ? ' course-card--open' : ''}`}>
      <button
        type="button"
        id={`course-card-${course.code.toLowerCase()}`}
        className="course-card__trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
      >
        <div className="course-card__top">
          <span className={`course-code course-code--${tone}`}>{course.code}</span>
          <div
            className="course-rating"
            aria-label={`Personal rating: ${course.rating} out of 5 stars`}
            title={`${course.rating} / 5`}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= course.rating ? undefined : 'course-rating__empty'}
              >
                <StarIcon filled={star <= course.rating} size={14} />
              </span>
            ))}
          </div>
        </div>

        <h3 className="course-card__name">{course.name}</h3>

        <div className="course-card__footer">
          <span>
            {course.topics.length} key {course.topics.length === 1 ? 'topic' : 'topics'}
          </span>
          <span className="course-card__chevron">
            <ChevronDownIcon size={16} />
          </span>
        </div>
      </button>

      <div id={panelId} className="course-card__panel" aria-hidden={!isOpen}>
        <div className="course-card__panel-inner">
          <div className="course-card__topics-wrap">
            <p className="course-card__topics-label">Key Topics Covered</p>
            <ul className="course-card__topics">
              {course.topics.map((topic) => (
                <li key={topic} className="course-card__topic">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
