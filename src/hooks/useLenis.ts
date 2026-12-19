"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollState, useScrollStore } from "./useScrollStore";
import { clamp } from "@/lib/utils";

let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/** Smoothly scroll to a section id (works with and without Lenis). */
export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) {
    lenisInstance.scrollTo(el, { duration: immediate ? 0 : 1.8, immediate, force: true });
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

/*
 * Coming back from a case study. Next keeps visited pages alive in React
 * <Activity> (cacheComponents), but hidden ones are display:none, so the
 * window scroll collapses to 0 and the visitor landed at the top of the page.
 * openCase() remembers where they were; the page restores it once its pins
 * are rebuilt (useSmoothScroll re-runs whenever Activity shows the page).
 */
const RETURN_KEY = "cs-return";
const RETURN_TTL = 30 * 60 * 1000;

export function rememberReturnScroll() {
  try {
    sessionStorage.setItem(RETURN_KEY, JSON.stringify({ path: location.pathname, y: Math.round(window.scrollY), t: Date.now() }));
  } catch {}
}

function restoreReturnScroll() {
  try {
    const raw = sessionStorage.getItem(RETURN_KEY);
    if (!raw) return;
    const { path, y, t } = JSON.parse(raw) as { path: string; y: number; t: number };
    if (path !== location.pathname) return; // not the page we left (a case page re-running this hook)
    sessionStorage.removeItem(RETURN_KEY);
    // an explicit #anchor (e.g. /#projects) or an old note wins over the saved spot
    if (location.hash || Date.now() - t > RETURN_TTL) return;
    const go = () => (lenisInstance ? lenisInstance.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y));
    go();
    // Next settles its own scroll after the navigation commits: land again after that
    requestAnimationFrame(() => requestAnimationFrame(go));
  } catch {}
}

interface Range {
  id: string;
  scene: number;
  top: number;
  height: number;
  a: number; // start of the "fully active" range
  b: number; // end of the "fully active" range
}

/**
 * Maps the scroll position to a continuous scene index for the Core.
 * While a section fills the viewport the index sits exactly on its scene
 * (shape holds still for reading); in the gap between two sections it
 * interpolates — that is where the particles swarm into the next shape.
 */
function computeScene(y: number, ranges: Range[]) {
  if (!ranges.length) return 1;
  if (y <= ranges[0].a) return ranges[0].scene;
  for (let i = 0; i < ranges.length; i++) {
    const r = ranges[i];
    if (y >= r.a && y <= r.b) return r.scene;
    const next = ranges[i + 1];
    if (next && y > r.b && y < next.a) {
      const t = (y - r.b) / Math.max(1, next.a - r.b);
      return r.scene + (next.scene - r.scene) * t;
    }
  }
  return ranges[ranges.length - 1].scene;
}

/**
 * Boots Lenis, keeps GSAP ScrollTrigger in sync with it, and publishes
 * progress / velocity / scene index / active section every frame.
 */
export function useSmoothScroll(reduced: boolean) {
  useEffect(() => {
    let ranges: Range[] = [];
    let lastY = window.scrollY;
    // Read from a scroll listener (or Lenis' own value), never window.scrollY in
    // the ticker: that read forces a layout whenever the frame's DOM is dirty —
    // on the persona gate that was a full-document layout on every hover frame.
    let nativeY = lastY;
    const onScroll = () => (nativeY = window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    let lastHeight = 0;
    // cached: reading scrollHeight every frame forces a layout every frame
    let maxScroll = 1;
    let roTimer: ReturnType<typeof setTimeout> | undefined;

    const measure = () => {
      const vh = window.innerHeight;
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
      ranges = els.map((el) => {
        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const height = rect.height;
        const a = top - vh * 0.25;
        const b = Math.max(top + vh * 0.25, top + height - vh * 0.75);
        return { id: el.id, scene: Number(el.dataset.scene), top, height, a, b };
      });
      lastHeight = document.body.scrollHeight;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    };

    if (!reduced) {
      lenisInstance = new Lenis({
        autoRaf: false,
        lerp: 0.09,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
        prevent: (node) => !!node.closest("[data-lenis-prevent]"),
      });
      lenisInstance.on("scroll", ScrollTrigger.update);
    }

    const tick = (time: number, deltaMs: number) => {
      lenisInstance?.raf(time * 1000);
      const y = lenisInstance ? lenisInstance.scroll : nativeY;
      const vh = window.innerHeight;
      const max = maxScroll;
      const rawV = lenisInstance
        ? lenisInstance.isScrolling
          ? lenisInstance.velocity
          : 0
        : y - lastY;
      lastY = y;
      scrollState.y = y;
      scrollState.progress = clamp(y / max);
      scrollState.velocity +=
        (rawV - scrollState.velocity) * (1 - Math.exp(-Math.min(deltaMs, 250) / 100));
      if (Math.abs(scrollState.velocity) < 0.01) scrollState.velocity = 0;
      if (Math.abs(rawV) > 0.1) scrollState.direction = rawV > 0 ? 1 : -1;
      scrollState.scene = computeScene(y, ranges);

      const mid = y + vh * 0.5;
      let active = ranges[0]?.id ?? "home";
      for (const r of ranges) {
        scrollState.local[r.id] = clamp((mid - r.top) / Math.max(1, r.height));
        if (mid >= r.top) active = r.id;
      }
      if (useScrollStore.getState().activeSection !== active) {
        useScrollStore.getState().set({ activeSection: active });
      }
      // impulses decay
      const decay = Math.min(deltaMs, 250) / 16.7;
      scrollState.burst *= Math.pow(0.96, decay);
      scrollState.pulse *= Math.pow(0.97, decay);
    };

    // first in the ticker: Lenis' scrollTo needs a clean layout, so it runs
    // before GSAP writes this frame's tween styles (else: a forced layout per frame)
    gsap.ticker.add(tick, false, true);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.addEventListener("refresh", measure);
    // Content height changes (filters, fonts, images) → re-measure pins.
    // Debounced and height-gated so pin-spacer changes can't loop. A refresh
    // re-lays-out the whole page (100 ms+), so it waits until scrolling stops:
    // mid-scroll it was a visible hitch and could jump pinned sections.
    const refreshWhenIdle = () => {
      clearTimeout(roTimer);
      roTimer = setTimeout(() => {
        if (lenisInstance?.isScrolling) return refreshWhenIdle();
        if (Math.abs(document.body.scrollHeight - lastHeight) > 4) ScrollTrigger.refresh();
      }, 250);
    };
    const ro = new ResizeObserver(refreshWhenIdle);
    ro.observe(document.body);
    measure();
    ScrollTrigger.refresh();
    restoreReturnScroll();
    // Pins can be created/re-created after mount (e.g. when the mobile/GPU
    // flags resolve) without a global refresh event — re-measure cheaply.
    // (skipped while scrolling: the reads force a layout, which stutters a scroll)
    // (and while the persona gate covers the page: nothing to measure for)
    const remeasure = setInterval(() => {
      if (!lenisInstance?.isScrolling && !document.documentElement.classList.contains("js-ask")) measure();
    }, 800);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("scroll", onScroll);
      ScrollTrigger.removeEventListener("refresh", measure);
      ro.disconnect();
      clearTimeout(roTimer);
      clearInterval(remeasure);
      lenisInstance?.destroy();
      lenisInstance = null;
    };
  }, [reduced]);
}
