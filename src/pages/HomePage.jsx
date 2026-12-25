import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { courses } from '../data/courses';
import { journeyEntries } from '../data/journey';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ArrowRightIcon, ArrowUpRightIcon, MapPinIcon } from '../components/Icons';
import homePortrait from '../assets/images/home.jpg';
import bibleBanner from '../assets/images/bible.jpg';
import '../styles/home.css';

export function HomePage() {
  useDocumentTitle();

  return (
    <div className="page-enter">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="container home-hero__grid">
          <div className="home-hero__content">
            <span className="eyebrow">{profile.tagline}</span>
            <h1 className="display-title home-hero__title">{profile.heroHeadline}</h1>
            <p className="home-hero__lead">{profile.heroLead}</p>

            <div className="home-hero__actions">
              <Link to="/journey" id="hero-cta-journey" className="btn btn--primary">
                Explore My Journey
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/school" id="hero-cta-school" className="btn btn--secondary">
                View CUHK Courses
              </Link>
            </div>

            <dl className="home-hero__facts">
              {profile.highlights.map((item) => (
                <div key={item.label} className="fact-item">
                  <dt className="fact-item__label">{item.label}</dt>
                  <dd className="fact-item__value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="home-hero__media">
            <figure className="portrait-frame">
              <div className="portrait-frame__img-wrap">
                <img
                  src={homePortrait}
                  alt="Thomas Tsui smiling outdoors in Fukuoka, Japan"
                  className="portrait-frame__img"
                  loading="eager"
                />
              </div>
              <figcaption className="portrait-frame__caption">
                <span className="portrait-frame__caption-loc">
                  <MapPinIcon size={14} />
                  Fukuoka, Japan
                </span>
                <span>{profile.monogram}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* About Narrative & Chapters */}
      <section className="home-story" aria-labelledby="about-heading">
        <div className="container">
          <div className="home-story__intro">
            <span className="eyebrow">About Me</span>
            <h2 id="about-heading" className="section-heading">
              Grounded in faith, shaped by Hong Kong, curious about the world.
            </h2>
            <p className="home-story__intro-text">{profile.introParagraph}</p>
          </div>

          <div className="chapters-grid">
            {profile.chapters.map((chapter) => (
              <article key={chapter.id} className="chapter-card">
                <span className="eyebrow">{chapter.eyebrow}</span>
                <h3 className="chapter-card__title">{chapter.title}</h3>
                <p className="chapter-card__body">{chapter.body}</p>
                {chapter.link && (
                  <a
                    href={chapter.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="chapter-card__link"
                  >
                    {chapter.link.label}
                    <ArrowUpRightIcon size={15} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Scripture Banner */}
      <section className="scripture-section" aria-label="Guiding scripture">
        <div className="container">
          <div className="scripture-banner">
            <img
              src={bibleBanner}
              alt="Open Bible resting on warm wooden planks"
              className="scripture-banner__bg"
              loading="lazy"
            />
            <div className="scripture-banner__overlay" aria-hidden="true" />
            <div className="scripture-banner__content">
              <span className="scripture-banner__label">Guiding Verse</span>
              <blockquote className="scripture-banner__quote">
                &ldquo;{profile.scripture.verse}&rdquo;
              </blockquote>
              <cite className="scripture-banner__ref">{profile.scripture.reference}</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Explore Links */}
      <section className="explore-section" aria-label="Explore more sections">
        <div className="container">
          <div className="explore-grid">
            <Link to="/school" id="explore-school-card" className="explore-card">
              <div>
                <span className="eyebrow">Academics</span>
                <h2 className="explore-card__title">{courses.length} CUHK Courses</h2>
                <p className="explore-card__desc">
                  Browse my coursework across Risk Management, Computer Science, Statistics,
                  Mathematics, and Finance with personal ratings and key topics.
                </p>
              </div>
              <span className="explore-card__arrow" aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
            </Link>

            <Link to="/journey" id="explore-journey-card" className="explore-card">
              <div>
                <span className="eyebrow">Timeline</span>
                <h2 className="explore-card__title">{journeyEntries.length} Life Milestones</h2>
                <p className="explore-card__desc">
                  Follow my path from growing up in Hong Kong and studying at CUHK to risk
                  management internships at Bupa and HSBC.
                </p>
              </div>
              <span className="explore-card__arrow" aria-hidden="true">
                <ArrowRightIcon size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
