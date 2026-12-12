import { useEffect, useState } from 'react';
import Sound from './Sound';

const sections = [
  { id: 'top', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('top');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    const update = () => {
      setScrolled(window.scrollY > 12);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? targets.find(el => el.matches(':target') && el.getBoundingClientRect().top >= 76) ?? targets.at(-1)
        : targets.findLast(el => el.getBoundingClientRect().top <= 112);
      setActive(current?.id ?? 'top');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);

  return (
    <nav
      aria-label="Main"
      className={`nav${scrolled || open ? ' nav-paper' : ''}`}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          event.currentTarget.querySelector('button[aria-expanded]').focus();
        }
      }}
    >
      <div className="container nav-inner">
        <a href="#top" aria-label="Jalay Rupera, home" className="nav-logo" onClick={() => setOpen(false)}>
          <img src="./favicon.svg" width="64" height="48" alt="" />
        </a>
        <button
          className="nav-menu"
          type="button"
          aria-label="Navigation menu"
          aria-controls="nav-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <div id="nav-links" className={`nav-links${open ? ' nav-open' : ''}`}>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
        <Sound />
      </div>
    </nav>
  );
}
