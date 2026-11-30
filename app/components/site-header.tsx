'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#ghonsi-proof', label: 'Ghonsi Proof' },
  { href: '#approach', label: 'Approach' },
  { href: '#writing', label: 'Writing' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' }
] as const;

const RAIL_ITEMS = [
  { id: 'top', label: 'Start', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'work', label: 'Work', number: '03' },
  { id: 'ghonsi-proof', label: 'Case study', number: '04' },
  { id: 'approach', label: 'Approach', number: '05' },
  { id: 'writing', label: 'Writing', number: '06' },
  { id: 'skills', label: 'Skills', number: '07' },
  { id: 'contact', label: 'Contact', number: '08' }
] as const;

const NAV_LINK_CLASS =
  'inline-block py-1 underline-offset-8 hover:underline hover:decoration-gold hover:decoration-2 aria-[current=true]:underline aria-[current=true]:decoration-gold aria-[current=true]:decoration-4';

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

export default function SiteHeader() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('top');
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const applyTheme = useCallback((nextDark: boolean) => {
    const run = () => {
      const root = document.documentElement;
      root.classList.toggle('dark', nextDark);
      try {
        localStorage.setItem('theme', nextDark ? 'dark' : 'light');
      } catch (error) {}
      document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
        meta.setAttribute('content', nextDark ? '#0e0e0d' : '#ffffff');
      });
      setDark(nextDark);
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as ViewTransitionDocument;
    if (doc.startViewTransition && !reduceMotion) {
      try {
        doc.startViewTransition(run);
        return;
      } catch (error) {}
    }
    run();
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const syncHeaderHeight = () => {
      const height = Math.round(header.getBoundingClientRect().height);
      if (height > 0) document.documentElement.style.setProperty('--header-h', `${height}px`);
    };

    syncHeaderHeight();
    const observer = 'ResizeObserver' in window ? new ResizeObserver(syncHeaderHeight) : null;
    observer?.observe(header);
    window.addEventListener('resize', syncHeaderHeight);
    window.addEventListener('load', syncHeaderHeight);
    document.fonts?.ready.then(syncHeaderHeight).catch(() => {});

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', syncHeaderHeight);
      window.removeEventListener('load', syncHeaderHeight);
    };
  }, []);


  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
    let ticking = false;

    const syncScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      const root = document.documentElement;

      root.style.setProperty('--scroll', progress.toFixed(4));
      root.style.setProperty('--route-progress', (progress * 100).toFixed(2));

      const marker = window.innerHeight * 0.38;
      let current = sections.length ? sections[0].id : 'top';

      for (let index = 0; index < sections.length; index += 1) {
        if (sections[index].getBoundingClientRect().top <= marker) current = sections[index].id;
        else break;
      }

      if (maxScroll > 0 && scrollTop >= maxScroll - 2 && sections.length) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
      ticking = false;
    };

    const requestSync = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener('scroll', requestSync, { passive: true });
    window.addEventListener('resize', requestSync);
    window.addEventListener('load', requestSync);

    return () => {
      window.removeEventListener('scroll', requestSync);
      window.removeEventListener('resize', requestSync);
      window.removeEventListener('load', requestSync);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    if (!menuOpen) {
      return () => document.body.classList.remove('nav-open');
    }

    const firstLink = navRef.current?.querySelector<HTMLAnchorElement>('a[href^="#"]');
    const focusTimer = window.setTimeout(() => {
      firstLink?.focus({ preventScroll: true });
    }, 100);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;
      const header = headerRef.current;
      if (!header) return;
      const items = Array.from(header.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('nav-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    const mobileNav = window.matchMedia('(max-width: 899px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (!event.matches) setMenuOpen(false);
    };

    mobileNav.addEventListener('change', closeOnDesktop);
    return () => mobileNav.removeEventListener('change', closeOnDesktop);
  }, []);

  const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    const id = event.currentTarget.getAttribute('href')?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    target.setAttribute('tabindex', '-1');
    window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
  };

  const activeIndex = RAIL_ITEMS.findIndex((item) => item.id === activeId);

  return (
    <>
      <header
        ref={headerRef}
        className="site-header sticky top-0 z-30 border-b-2 border-rule bg-paper/95 backdrop-blur"
      >
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3 md:flex-nowrap">
          <a href="#top" className="brand font-display text-2xl uppercase tracking-wide">
            Victor Gunduor
          </a>
          <div className="header-actions">
            <button
              type="button"
              id="theme-toggle"
              className="inline-flex h-10 w-10 items-center justify-center border-2 border-rule hover:bg-ink hover:text-paper"
              aria-pressed={dark}
              onClick={() => applyTheme(!dark)}
            >
              <span className="sr-only">{dark ? 'Switch to light mode' : 'Switch to dark mode'}</span>
              <svg
                className="h-5 w-5 dark:hidden"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
              <svg
                className="hidden h-5 w-5 dark:block"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              id="menu-btn"
              className="btn btn-line !min-h-0 !px-4 !py-2 md:hidden"
              aria-expanded={menuOpen}
              aria-controls="nav-links"
              onClick={() => setMenuOpen((open) => !open)}
            >
              Menu
            </button>
          </div>
          <nav aria-label="Primary" className="w-full md:w-auto">
            <ul
              id="nav-links"
              ref={navRef}
              data-open={menuOpen ? 'true' : 'false'}
              className="flex flex-col gap-1 pb-3 pt-2 font-semibold md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:pb-0 md:pt-0"
            >
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    className={NAV_LINK_CLASS}
                    href={link.href}
                    aria-current={activeId === link.href.slice(1) ? 'true' : undefined}
                    onClick={onNavClick}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <span className="read-progress" aria-hidden="true">
          <span id="read-progress-bar" />
        </span>
      </header>

      <div
        id="nav-backdrop"
        className="nav-backdrop"
        aria-hidden={menuOpen ? 'false' : 'true'}
        onClick={() => setMenuOpen(false)}
      />


      <div className="journey-rail" aria-hidden="true">
        <div className="rail-track">
          <span className="rail-fill" />
          <div className="rail-items">
            {RAIL_ITEMS.map((item, index) => (
              <span
                key={item.id}
                className={`rail-item${index === activeIndex ? ' is-active' : ''}${
                  index < activeIndex ? ' is-passed' : ''
                }`}
                data-rail={item.id}
              >
                <span className="rail-label">{item.label}</span>
                {item.number}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

