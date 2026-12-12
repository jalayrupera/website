import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/profile';

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="container">
        <h1>Jalay Rupera<span>.</span></h1>
        <p className="hero-role">Just an engineer</p>
        <p className="hero-intro">
          I build distributed systems in Python and the interfaces hospital staff use to run
          344,000 insurance eligibility checks each week.
        </p>
        <a href={`mailto:${EMAIL}`} className="hero-contact">
          Get in touch
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 19 19 5M5.5 5H19v13.5" />
          </svg>
        </a>
        <div className="hero-meta">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 22v-3.1c-3.3 1-4.5-.6-5.1-1.8-.3-.7-1-1.3-1.6-1.5M15 22v-3.6c0-1.2-.3-2-1-2.5 3.3-.4 6.5-1.7 6.5-7.1 0-1.5-.5-2.7-1.5-3.8.2-1.1.2-2.4-.2-3.5-1.4-.1-3.1.8-4.2 1.6a12 12 0 0 0-5.2 0C8.3 2.3 6.6 1.4 5.2 1.5 4.8 2.6 4.8 3.9 5 5c-1 1.1-1.5 2.3-1.5 3.8 0 5.4 3.2 6.7 6.5 7.1-.7.5-1 1.3-1 2.5v1" />
            </svg>
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
              <path d="M7 10.5V17m4-6.5V17m0-3a3 3 0 0 1 6 0v3M7 7h.01" strokeWidth="2.2" />
            </svg>
          </a>
          <span className="location">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.75" />
            </svg>
            Bangalore, India
          </span>
        </div>
      </div>
    </header>
  );
}
