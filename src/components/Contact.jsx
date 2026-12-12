import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_FILE } from '../data/profile';
import '../styles/contact.css';

function Arrow({ direction = 'out' }) {
  return (
    <svg className={`contact-arrow contact-arrow-${direction}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 18V2M3 9l7-7 7 7" />
    </svg>
  );
}

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="container">
        <div className="contact-intro">
          <h2>Let’s talk<span>.</span></h2>
          <p>I’m open to full-stack engineering and distributed systems roles.</p>
          <a href={`mailto:${EMAIL}`} className="contact-address">
            {EMAIL} <Arrow />
          </a>
          <div className="contact-actions">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
              GitHub <Arrow />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              LinkedIn <Arrow />
            </a>
            <a href={RESUME_FILE} download>
              Résumé <Arrow direction="down" />
            </a>
          </div>
        </div>
        <div className="contact-base">
          <span>© {new Date().getFullYear()} Jalay Rupera</span>
          <a href="#top">
            Back to top <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
