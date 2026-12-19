"use client";

import { useEffect } from "react";

const REVEAL_CLEANUP_BUFFER_MS = 800;

export default function ScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    const root = document.documentElement;
    const timers: number[] = [];
    const pending = new Set<HTMLElement>();

    const allRevealEls = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const staggerContainers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-stagger]")
    );

    const revealElement = (el: HTMLElement) => {
      if (el.dataset.revealed === "true") return;
      el.dataset.revealed = "true";
      pending.delete(el);

      const rawDelay = el.style.getPropertyValue("--reveal-delay").trim();
      const delayMs = rawDelay.endsWith("ms")
        ? Number.parseFloat(rawDelay) || 0
        : 0;

      const timer = window.setTimeout(() => {
        el.dataset.revealDone = "true";
      }, delayMs + REVEAL_CLEANUP_BUFFER_MS);
      timers.push(timer);
    };

    const revealGroupOrEl = (target: HTMLElement) => {
      if (target.hasAttribute("data-reveal-stagger")) {
        target
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach(revealElement);
      } else {
        revealElement(target);
      }
      pending.delete(target);
    };

    // Revela imediatamente o que já está acima ou dentro da viewport inicial
    // antes de ativar os estados ocultos (evita FOUC e links diretos por âncora invisíveis).
    const initialFold = window.innerHeight * 0.96;
    for (const container of staggerContainers) {
      if (container.getBoundingClientRect().top < initialFold) {
        revealGroupOrEl(container);
      }
    }
    for (const el of allRevealEls) {
      if (el.dataset.revealed === "true") continue;
      if (el.closest("[data-reveal-stagger]")) continue;
      if (el.getBoundingClientRect().top < initialFold) {
        revealElement(el);
      }
    }

    root.dataset.revealReady = "true";

    const cleanupListeners = () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          revealGroupOrEl(target);
          observer.unobserve(target);
        }
        if (pending.size === 0) {
          cleanupListeners();
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    // Complemento leve para elementos com clip-path (Chromium pode não reportar
    // interseção em elementos cujo box visual está 100% recortado por clip-path)
    // e para saltos rápidos de rolagem.
    let rafId: number | null = null;
    const checkPending = () => {
      rafId = null;
      const triggerY = window.innerHeight * 0.92;
      for (const target of Array.from(pending)) {
        const rect = target.getBoundingClientRect();
        if (rect.top < triggerY && rect.bottom > 0) {
          revealGroupOrEl(target);
          observer.unobserve(target);
        }
      }
      if (pending.size === 0) {
        cleanupListeners();
      }
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(checkPending);
    };

    for (const container of staggerContainers) {
      const hasPending = container.querySelector(
        '[data-reveal]:not([data-revealed="true"])'
      );
      if (hasPending) {
        pending.add(container);
        observer.observe(container);
      }
    }

    for (const el of allRevealEls) {
      if (el.dataset.revealed === "true") continue;
      if (el.closest("[data-reveal-stagger]")) continue;
      pending.add(el);
      observer.observe(el);
    }

    if (pending.size > 0) {
      window.addEventListener("scroll", onScrollOrResize, { passive: true });
      window.addEventListener("resize", onScrollOrResize, { passive: true });
    }

    return () => {
      cleanupListeners();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
    };
  }, []);

  return null;
}
