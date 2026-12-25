import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <span className="site-footer__title">{profile.fullName}</span>
            <p className="site-footer__quote">
              &ldquo;{profile.scripture.verse}&rdquo; &mdash; {profile.scripture.reference}
            </p>
          </div>

          <nav className="site-footer__links" aria-label="Footer navigation">
            {profile.navigation.map((item) => (
              <Link key={item.to} to={item.to} className="site-footer__link">
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${profile.contact.email}`} className="site-footer__link">
              Email
            </a>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <span>
            &copy; {year} {profile.shortName}. Built with care in {profile.location}.
          </span>
          <span>Deployed via GitHub Actions</span>
        </div>
      </div>
    </footer>
  );
}
