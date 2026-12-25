import { useState } from 'react';
import { profile } from '../data/profile';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons';
import treePhoto from '../assets/images/tree.jpg';
import '../styles/contact.css';

function SocialIcon({ id }) {
  if (id === 'linkedin') return <LinkedInIcon size={20} />;
  if (id === 'github') return <GitHubIcon size={20} />;
  if (id === 'instagram') return <InstagramIcon size={20} />;
  return <ArrowUpRightIcon size={20} />;
}

export function ContactPage() {
  useDocumentTitle('Contact');

  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${profile.contact.email}`;
    }
  };

  return (
    <div className="page-enter">
      <header className="page-header">
        <div className="container">
          <div className="page-header__inner">
            <span className="eyebrow">Contact</span>
            <h1 className="page-header__title">{profile.contact.heading}</h1>
            <p className="page-header__subtitle">{profile.contact.subheading}</p>
          </div>
        </div>
      </header>

      <section className="container" aria-label="Contact options">
        <div className="contact-grid">
          <div className="contact-channels">
            <div className="email-card">
              <div className="email-card__header">
                <span className="channel-icon">
                  <MailIcon size={20} />
                </span>
                <div>
                  <div className="email-card__label">Direct Email</div>
                  <div className="email-card__address">{profile.contact.email}</div>
                </div>
              </div>

              <div className="email-card__actions">
                <a
                  href={`mailto:${profile.contact.email}`}
                  id="contact-email-link"
                  className="btn btn--primary"
                >
                  Send an Email
                  <ArrowUpRightIcon size={15} />
                </a>
                <button
                  type="button"
                  id="contact-copy-email-btn"
                  className="btn btn--secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <CheckIcon size={15} />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <CopyIcon size={15} />
                      Copy Address
                    </>
                  )}
                </button>
              </div>
            </div>

            {profile.contact.socials.map((social) => (
              <a
                key={social.id}
                id={`contact-social-${social.id}`}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="social-card"
              >
                <div className="social-card__left">
                  <span className="channel-icon">
                    <SocialIcon id={social.id} />
                  </span>
                  <div>
                    <div>
                      <span className="social-card__title">{social.label}</span>
                      <span className="social-card__handle">{social.handle}</span>
                    </div>
                    <p className="social-card__desc">{social.description}</p>
                  </div>
                </div>
                <span className="social-card__arrow" aria-hidden="true">
                  <ArrowUpRightIcon size={18} />
                </span>
              </a>
            ))}
          </div>

          <figure className="contact-photo-card">
            <div className="contact-photo-card__img-wrap">
              <img
                src={treePhoto}
                alt="Sunlit frangipani tree beneath a bright blue Hong Kong sky"
                className="contact-photo-card__img"
                loading="lazy"
              />
            </div>
            <figcaption className="contact-photo-card__caption">
              <span className="contact-photo-card__loc">
                <MapPinIcon size={14} />
                Hong Kong
              </span>
              <span>Frangipani Tree</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
