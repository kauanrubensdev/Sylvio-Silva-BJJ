"use client";

import { useEffect } from "react";

const REVEAL_CLEANUP_BUFFER_MS = 980;

function parseDelayMs(el: HTMLElement): number {
  const raw = el.style.getPropertyValue("--reveal-delay").trim();
  return raw.endsWith("ms") ? Number.parseFloat(raw) || 0 : 0;
}

function shouldEnter(el: HTMLElement, vh: number): boolean {
  const rect = el.getBoundingClientRect();
  const noFimDaPagina =
    window.scrollY + vh >= document.documentElement.scrollHeight - 24;
  return rect.top <= vh * 0.94 || noFimDaPagina;
}

export default function ScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    const root = document.documentElement;
    const timers = new Map<HTMLElement, number>();

    const allRevealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const staggerContainers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-stagger]")
    );
    const parallaxEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]")
    );

    const trackedTargets: HTMLElement[] = [
      ...staggerContainers,
      ...allRevealEls.filter((el) => !el.closest("[data-reveal-stagger]")),
    ];

    const revealElement = (el: HTMLElement) => {
      if (el.dataset.revealed === "true") return;
      el.dataset.revealed = "true";

      const prevTimer = timers.get(el);
      if (prevTimer !== undefined) {
        window.clearTimeout(prevTimer);
      }

      const timer = window.setTimeout(() => {
        timers.delete(el);
        if (el.dataset.revealed === "true") {
          el.dataset.revealDone = "true";
        }
      }, parseDelayMs(el) + REVEAL_CLEANUP_BUFFER_MS);
      timers.set(el, timer);
    };

    const revealTarget = (target: HTMLElement) => {
      if (target.hasAttribute("data-reveal-stagger")) {
        target
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach(revealElement);
      } else {
        revealElement(target);
      }
    };

    const revealByHash = (hash: string) => {
      if (!hash || hash.length < 2) return;
      const id = decodeURIComponent(hash.slice(1));
      const destino = document.getElementById(id);
      if (!destino) return;
      if (destino.hasAttribute("data-reveal")) {
        revealElement(destino);
      }
      destino
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach(revealElement);
    };

    const updateParallax = (vh: number) => {
      if (parallaxEls.length === 0) return;
      const maxShift = window.innerWidth >= 1024 ? 22 : 12;
      const halfVh = vh / 2;

      for (const el of parallaxEls) {
        const container = el.parentElement;
        if (!container) continue;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) continue;

        const center = rect.top + rect.height / 2;
        const range = halfVh + rect.height / 2;
        const progress = Math.max(-1, Math.min(1, (center - halfVh) / range));
        el.style.setProperty(
          "--parallax-y",
          `${(progress * maxShift).toFixed(2)}px`
        );
      }
    };

    const updateAll = () => {
      const vh = window.innerHeight;
      for (const target of trackedTargets) {
        if (shouldEnter(target, vh)) {
          revealTarget(target);
        }
      }
      updateParallax(vh);
    };

    // Estado inicial antes de ativar os estados ocultos (sem flash em links diretos)
    if (window.location.hash) {
      revealByHash(window.location.hash);
    }
    const initialVh = window.innerHeight;
    for (const target of trackedTargets) {
      if (shouldEnter(target, initialVh)) {
        revealTarget(target);
      }
    }
    updateParallax(initialVh);

    root.dataset.revealReady = "true";

    let rafId: number | null = null;
    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        updateAll();
      });
    };

    const onHashChange = () => {
      revealByHash(window.location.hash);
      scheduleUpdate();
    };

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (href) {
        revealByHash(href);
      }
    };

    const observer = new IntersectionObserver(
      () => {
        scheduleUpdate();
      },
      {
        threshold: [0, 0.15],
      }
    );

    for (const target of trackedTargets) {
      observer.observe(target);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("load", scheduleUpdate);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onAnchorClick);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onAnchorClick);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  return null;
}

