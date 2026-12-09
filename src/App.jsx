import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'services', 'contact'];

const SECTION_TITLES = {
  home: 'Zohaib — Developer & Creative Web Designer',
  about: 'About — Zohaib Portfolio',
  skills: 'Skills — Zohaib Portfolio',
  projects: 'Projects — Zohaib Portfolio',
  services: 'Services — Zohaib Portfolio',
  contact: 'Contact — Zohaib Portfolio',
};

function resolveRoute() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();

  if (path === '' || path === '/') {
    if (hash && SECTION_IDS.includes(hash)) {
      return { isNotFound: false, section: hash };
    }
    return { isNotFound: false, section: 'home' };
  }

  const segment = path.replace(/^\//, '');
  if (SECTION_IDS.includes(segment)) {
    return { isNotFound: false, section: segment };
  }

  return { isNotFound: true, section: 'home' };
}

export default function App() {
  const initialRoute = resolveRoute();
  const [activeSection, setActiveSection] = useState(initialRoute.section);
  const [isNotFound, setIsNotFound] = useState(initialRoute.isNotFound);

  const scrollToSection = useCallback((sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId) => {
      const nextSection = SECTION_IDS.includes(sectionId) ? sectionId : 'home';
      const targetUrl = nextSection === 'home' ? '/' : `/#${nextSection}`;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({ section: nextSection }, '', targetUrl);
      }

      setIsNotFound(false);
      setActiveSection(nextSection);
      document.title = SECTION_TITLES[nextSection] || SECTION_TITLES.home;

      requestAnimationFrame(() => {
        scrollToSection(nextSection);
      });
    },
    [scrollToSection]
  );

  // Sync browser back/forward and initial route navigation
  useEffect(() => {
    const syncFromLocation = () => {
      const route = resolveRoute();
      setIsNotFound(route.isNotFound);
      setActiveSection(route.section);

      if (route.isNotFound) {
        document.title = 'Page Not Found — Zohaib Portfolio';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.title = SECTION_TITLES[route.section] || SECTION_TITLES.home;
        if (route.section !== 'home') {
          requestAnimationFrame(() => scrollToSection(route.section));
        }
      }
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, [scrollToSection]);

  // Highlight active navbar item on scroll
  useEffect(() => {
    if (isNotFound) return undefined;

    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 150;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [isNotFound]);

  // Reveal sections smoothly on scroll
  useEffect(() => {
    if (isNotFound) return undefined;

    const sections = document.querySelectorAll('.reveal-section');
    if (!sections.length) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return undefined;
    }

    const revealVisibleSections = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.92 && rect.bottom >= 0) {
          sec.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    revealVisibleSections();
    window.addEventListener('scroll', revealVisibleSections, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealVisibleSections);
    };
  }, [isNotFound]);

  return (
    <div className="min-h-screen bg-[#18252A] text-white flex flex-col">
      <Navbar activeSection={isNotFound ? '' : activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {isNotFound ? (
          <NotFound onGoHome={() => handleNavigate('home')} />
        ) : (
          <Home onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
