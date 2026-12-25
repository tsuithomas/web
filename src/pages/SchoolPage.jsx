import { useMemo, useState } from 'react';
import { courses } from '../data/courses';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CourseCard } from '../components/CourseCard';
import { SearchIcon } from '../components/Icons';
import '../styles/school.css';

const FACULTIES = [
  'All',
  'Risk Management',
  'Computer Science',
  'Statistics',
  'Mathematics',
  'Finance',
  'Other',
];

export function SchoolPage() {
  useDocumentTitle('School');

  const [selectedFaculty, setSelectedFaculty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('faculty');
  const [openCodes, setOpenCodes] = useState(() => new Set());

  const stats = useMemo(() => {
    const total = courses.length;
    const faculties = new Set(courses.map((c) => c.faculty)).size;
    const fiveStar = courses.filter((c) => c.rating === 5).length;
    const avg = (courses.reduce((sum, c) => sum + c.rating, 0) / total).toFixed(1);
    return { total, faculties, fiveStar, avg };
  }, []);

  const facultyCounts = useMemo(() => {
    const counts = { All: courses.length };
    courses.forEach((course) => {
      counts[course.faculty] = (counts[course.faculty] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesFaculty = selectedFaculty === 'All' || course.faculty === selectedFaculty;
      if (!matchesFaculty) return false;
      if (!query) return true;
      return (
        course.code.toLowerCase().includes(query) ||
        course.name.toLowerCase().includes(query) ||
        course.faculty.toLowerCase().includes(query) ||
        course.topics.some((topic) => topic.toLowerCase().includes(query))
      );
    });
  }, [selectedFaculty, searchQuery]);

  const groupedCourses = useMemo(() => {
    if (sortBy !== 'faculty') {
      const sorted = [...filteredCourses].sort((a, b) => {
        if (sortBy === 'rating') {
          return b.rating - a.rating || a.code.localeCompare(b.code);
        }
        return a.code.localeCompare(b.code);
      });
      return [['Matching Courses', sorted]];
    }

    const groups = new Map();
    filteredCourses.forEach((course) => {
      if (!groups.has(course.faculty)) {
        groups.set(course.faculty, []);
      }
      groups.get(course.faculty).push(course);
    });
    return Array.from(groups.entries());
  }, [filteredCourses, sortBy]);

  const allVisibleOpen =
    filteredCourses.length > 0 && filteredCourses.every((c) => openCodes.has(c.code));

  const toggleCourse = (code) => {
    setOpenCodes((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    if (allVisibleOpen) {
      setOpenCodes(new Set());
    } else {
      setOpenCodes(new Set(filteredCourses.map((c) => c.code)));
    }
  };

  const handleResetFilters = () => {
    setSelectedFaculty('All');
    setSearchQuery('');
    setSortBy('faculty');
  };

  return (
    <div className="page-enter">
      <header className="page-header">
        <div className="container">
          <div className="page-header__inner">
            <span className="eyebrow">CUHK · B.Sc. Risk Management Science</span>
            <h1 className="page-header__title">Coursework &amp; Reflections</h1>
            <p className="page-header__subtitle">
              A curated record of the university courses I have taken, with personal star ratings
              for how much I enjoyed each one. Select any course to inspect the key topics covered.
            </p>
          </div>
        </div>
      </header>

      <section className="container" aria-label="Course catalog">
        {/* Summary Stats */}
        <div className="school-stats">
          <div className="stat-card">
            <span className="stat-card__value">{stats.total}</span>
            <span className="stat-card__label">Courses Logged</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__value">{stats.faculties}</span>
            <span className="stat-card__label">Disciplines</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__value">{stats.fiveStar}</span>
            <span className="stat-card__label">5-Star Favorites</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__value">{stats.avg} / 5</span>
            <span className="stat-card__label">Average Rating</span>
          </div>
        </div>

        {/* Search, Sort & Filter Toolbar */}
        <div className="school-controls">
          <div className="school-controls__top">
            <div className="search-field">
              <span className="search-field__icon">
                <SearchIcon size={17} />
              </span>
              <label htmlFor="course-search-input" className="sr-only">
                Search courses by code, name, or topic
              </label>
              <input
                id="course-search-input"
                type="search"
                className="search-field__input"
                placeholder="Search by code, title, or topic (e.g. Stochastic, React, C++)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <label htmlFor="course-sort-select" className="sr-only">
              Sort courses
            </label>
            <select
              id="course-sort-select"
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="faculty">Group by Discipline</option>
              <option value="rating">Highest Rated First</option>
              <option value="code">Sort by Course Code</option>
            </select>

            <button
              type="button"
              id="toggle-all-courses-btn"
              className="toggle-all-btn"
              onClick={handleToggleAll}
              disabled={filteredCourses.length === 0}
            >
              {allVisibleOpen ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter by discipline">
            {FACULTIES.map((faculty) => {
              const isActive = selectedFaculty === faculty;
              return (
                <button
                  key={faculty}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  id={`filter-faculty-${faculty.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`filter-tab${isActive ? ' filter-tab--active' : ''}`}
                  onClick={() => setSelectedFaculty(faculty)}
                >
                  <span>{faculty}</span>
                  <span className="filter-tab__count">{facultyCounts[faculty] || 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Course Groups */}
        {filteredCourses.length === 0 ? (
          <div className="empty-state">
            <p>No courses matched &ldquo;{searchQuery}&rdquo;.</p>
            <button type="button" className="btn btn--secondary" onClick={handleResetFilters}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="faculty-sections">
            {groupedCourses.map(([groupName, groupItems]) => (
              <section key={groupName} aria-label={groupName}>
                <div className="faculty-section__header">
                  <h2 className="faculty-section__title">{groupName}</h2>
                  <span className="faculty-section__count">
                    {groupItems.length} {groupItems.length === 1 ? 'course' : 'courses'}
                  </span>
                </div>
                <div className="courses-grid">
                  {groupItems.map((course) => (
                    <CourseCard
                      key={course.code}
                      course={course}
                      isOpen={openCodes.has(course.code)}
                      onToggle={() => toggleCourse(course.code)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
