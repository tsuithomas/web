import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ArrowRightIcon } from '../components/Icons';
import '../styles/contact.css';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <section className="container not-found page-enter" aria-labelledby="not-found-title">
      <span className="not-found__code">Error 404</span>
      <h1 id="not-found-title" className="not-found__title">
        This page couldn&apos;t be found.
      </h1>
      <p className="not-found__desc">
        The link may be outdated or the page may have moved. Head back to the home page to explore
        my background, CUHK courses, or journey.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn--primary">
          Back to Home
          <ArrowRightIcon size={16} />
        </Link>
        <Link to="/contact" className="btn btn--secondary">
          Get in Touch
        </Link>
      </div>
    </section>
  );
}
