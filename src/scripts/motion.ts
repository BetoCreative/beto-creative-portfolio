import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  gsap.registerPlugin(ScrollTrigger);

  document.documentElement.classList.add('lenis-active');

  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Smooth scrolling for same-page hash links via Lenis
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href) return;

      const url = new URL(href, window.location.href);
      const isSamePage =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/+$/, '') === window.location.pathname.replace(/\/+$/, '');

      if (!isSamePage || !url.hash) return;

      if (url.hash === '#top') {
        event.preventDefault();
        lenis.scrollTo(0);
        return;
      }

      const target = document.querySelector<HTMLElement>(url.hash);
      if (target) {
        event.preventDefault();
        lenis.scrollTo(target, { offset: -72 });
      }
    });
  });

  // Infinite marquee loops with smooth hover deceleration
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((container) => {
    const track = container.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;

    container.classList.add('gsap-marquee');

    const duration = Number(container.getAttribute('data-marquee-duration')) || 62;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration,
      ease: 'none',
      repeat: -1,
    });

    container.addEventListener('mouseenter', () => {
      gsap.to(tween, { timeScale: 0.25, duration: 0.75, ease: 'power2.out' });
    });

    container.addEventListener('mouseleave', () => {
      gsap.to(tween, { timeScale: 1, duration: 0.75, ease: 'power2.out' });
    });
  });

  // Above-the-fold hero reveal
  const heroItems = document.querySelectorAll<HTMLElement>('[data-hero-reveal]');
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // Section headings reveal
  document.querySelectorAll<HTMLElement>('[data-reveal="heading"]').forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      },
    });
  });

  // Hairline dividers reveal
  document.querySelectorAll<HTMLElement>('[data-reveal="line"]').forEach((el) => {
    gsap.from(el, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      },
    });
  });

  // Staggered content groups reveal
  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (items.length === 0) return;

    gsap.from(items, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: group,
        start: 'top 86%',
        once: true,
      },
    });
  });

  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}
