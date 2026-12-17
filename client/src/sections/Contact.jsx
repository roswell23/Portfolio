import { useEffect, useState } from 'react';
import {
  Briefcase,
  Calendar,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Users,
} from 'lucide-react';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '../data/socialLinks.js';
import { submitContactMessage } from '../lib/supabase.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TRUST_BULLETS = [
  { label: 'Replies within 24 hours', icon: Clock },
  { label: 'Available for freelance & full-time roles', icon: Briefcase },
  { label: 'Direct collaboration — no middlemen', icon: Users },
];

/**
 * Editorial Contact section (ADR-008):
 * Top asymmetric 2-column grid (intro + trust bullets + social icon links | contact form card)
 * above a bottom 3-column quick-contact card row (Email Me, Schedule a Call, Location).
 */
function Contact({ email = CONTACT_EMAIL, socialLinks = SOCIAL_LINKS }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const hasEmail = typeof email === 'string' && email.trim().length > 0;
  const emailValue = hasEmail ? email.trim() : '';

  const linksById = Object.fromEntries(
    (Array.isArray(socialLinks) ? socialLinks : []).map((item) => [item.id, item])
  );

  const githubUrl =
    typeof linksById.github?.url === 'string' && linksById.github.url.trim().length > 0
      ? linksById.github.url.trim()
      : null;
  const linkedinUrl =
    typeof linksById.linkedin?.url === 'string' && linksById.linkedin.url.trim().length > 0
      ? linksById.linkedin.url.trim()
      : null;

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    if (hasEmail && navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(emailValue);
      } catch {
        // Fallback state feedback still triggers cleanly.
      }
    }
    setCopied(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage('Please fill out your name, email, and message.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setSubmitted(false);
    setErrorMessage('');

    try {
      await submitContactMessage({
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : 'Unable to send message right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section section-alt" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-top-grid">
          <div className="contact-intro-col">
            <span className="section-eyebrow">[ 06 // CONTACT ]</span>
            <h2 id="contact-heading" className="section-heading">
              Get in Touch
            </h2>
            <p className="section-lead">
              Have a project in mind, a role to discuss, or just want to say hi? Feel free to reach out.
            </p>

            <ul className="contact-trust-list">
              {TRUST_BULLETS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="contact-trust-item">
                    <span className="contact-trust-badge" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="contact-social-group" aria-label="Social profiles">
              <a
                href={githubUrl || '#'}
                target={githubUrl ? '_blank' : undefined}
                rel={githubUrl ? 'noopener noreferrer' : undefined}
                aria-disabled={githubUrl ? undefined : 'true'}
                onClick={githubUrl ? undefined : (event) => event.preventDefault()}
                className="btn btn-secondary contact-icon-btn"
                aria-label="GitHub"
              >
                <Github size={17} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={linkedinUrl || '#'}
                target={linkedinUrl ? '_blank' : undefined}
                rel={linkedinUrl ? 'noopener noreferrer' : undefined}
                aria-disabled={linkedinUrl ? undefined : 'true'}
                onClick={linkedinUrl ? undefined : (event) => event.preventDefault()}
                className="btn btn-secondary contact-icon-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={hasEmail ? `mailto:${emailValue}` : '#contact-name'}
                className="btn btn-secondary contact-icon-btn"
                aria-label="Send email"
              >
                <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-card spotlight-card">
            <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <label htmlFor="contact-name" className="contact-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact-input"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email" className="contact-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact-input"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message" className="contact-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your project or role..."
                  value={formData.message}
                  onChange={handleChange}
                  className="contact-input contact-textarea"
                />
              </div>

              {submitted && (
                <p className="contact-submit-status" role="status" aria-live="polite">
                  Thanks for reaching out! Your message has been received.
                </p>
              )}

              {errorMessage && (
                <p className="contact-submit-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary contact-submit-btn"
                disabled={isSubmitting}
              >
                <Send size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>

        <div className="contact-bottom-grid">
          <div className="contact-quick-card spotlight-card">
            <span className="contact-quick-icon" aria-hidden="true">
              <Mail size={18} strokeWidth={1.75} />
            </span>
            <h3 className="contact-quick-title">Email Me</h3>
            {hasEmail ? (
              <a href={`mailto:${emailValue}`} className="contact-quick-link">
                {emailValue}
              </a>
            ) : (
              <p className="contact-quick-text">Direct message via the form above</p>
            )}
            <button
              type="button"
              className={`btn btn-secondary contact-copy-btn${copied ? ' is-copied' : ''}`}
              onClick={handleCopyEmail}
            >
              {copied ? (
                <>
                  <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          <div className="contact-quick-card spotlight-card">
            <span className="contact-quick-icon" aria-hidden="true">
              <Calendar size={18} strokeWidth={1.75} />
            </span>
            <h3 className="contact-quick-title">Schedule a Call</h3>
            <p className="contact-quick-text">Available for intro calls &amp; technical chats</p>
            <a href="#contact-name" className="contact-quick-link">
              Request a time slot
            </a>
          </div>

          <div className="contact-quick-card spotlight-card">
            <span className="contact-quick-icon" aria-hidden="true">
              <MapPin size={18} strokeWidth={1.75} />
            </span>
            <h3 className="contact-quick-title">Location</h3>
            <p className="contact-quick-text">General Trias, PH (UTC+8)</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
