import { useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;

export function initScroll() {
  const fine = window.matchMedia("(pointer: fine)").matches;
  if (!fine || prefersReducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
    lenis = null;
  };
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.6 });
  else window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function scrollToElement(selector, offset = 0) {
  const el = document.querySelector(selector);
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY - offset);
}

export function scrollToDrop() {
  const st = ScrollTrigger.getById("shop");
  if (st) scrollToY(st.end);
  else scrollToElement("#drop", 60);
}

let activeScene = 0;
const listeners = new Set();

export function setActiveScene(index) {
  if (index === activeScene) return;
  activeScene = index;
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const useActiveScene = () => useSyncExternalStore(subscribe, () => activeScene);
