import { useEffect } from 'react';

import Nav from './components/Nav';
import Hero from './components/Hero';
import Signal from './components/Signal';
import Experience from './components/Experience';
import Stack from './components/Stack';
import Contact from './components/Contact';
import { initAnalytics, trackLinkClicks } from './lib/analytics';
import './styles/components.css';

function App() {
  useEffect(() => {
    initAnalytics();
    return trackLinkClicks();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Signal />
        <Experience />
        <Stack />
      </main>
      <Contact />
    </>
  );
}

export default App;
