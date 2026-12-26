import { useEffect, useState } from 'react';

/**
 * Tracks the active section ID for navigation highlighting.
 * Ensures no section (like "About") is highlighted while the Hero (#top)
 * section is still in view. Pairs with native CSS `scroll-target-group: auto`
 * where supported and falls back to IntersectionObserver elsewhere.
 */
export function useScrollSpy(sectionIds) {
  const [activeId, setActiveId] = useState('');
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !sectionIds.length) return undefined;

    const isHeroVisible = () => {
      const hero = document.getElementById('top');
      if (!hero) return window.scrollY < 160;
      const rect = hero.getBoundingClientRect();
      // Keep nav clear while the Hero section occupies the upper half of the viewport
      return rect.bottom > window.innerHeight * 0.45;
    };

    const supportsNative =
      typeof CSS !== 'undefined' &&
      CSS.supports &&
      CSS.supports('scroll-target-group: auto');

    const computeActiveFallback = () => {
      if (isHeroVisible()) {
        setInHero(true);
        setActiveId('');
        return;
      }

      setInHero(false);
      const viewportMarker = window.innerHeight * 0.42;
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMarker) {
          current = id;
        }
      }

      // If near the very bottom of the page, highlight the final section
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveId(current);
    };

    if (supportsNative) {
      let rafId = 0;
      const syncFromNative = () => {
        if (isHeroVisible()) {
          setInHero(true);
          setActiveId('');
          return;
        }

        setInHero(false);
        const currentLink = document.querySelector('.nav-scrollspy a:target-current');
        if (currentLink) {
          const href = currentLink.getAttribute('href') || '';
          setActiveId(href.startsWith('#') ? href.slice(1) : '');
        } else {
          computeActiveFallback();
        }
      };

      const onScroll = () => {
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            syncFromNative();
          });
        }
      };

      syncFromNative();
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('scrollend', syncFromNative, { passive: true });
      window.addEventListener('hashchange', syncFromNative);

      return () => {
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('scrollend', syncFromNative);
        window.removeEventListener('hashchange', syncFromNative);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          computeActiveFallback();
        });
      }
    };

    const observer = new IntersectionObserver(
      () => computeActiveFallback(),
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    ['top', ...sectionIds]
      .map((id) => document.getElementById(id))
      .filter(Boolean)
      .forEach((el) => observer.observe(el));

    computeActiveFallback();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return { activeId, inHero };
}
