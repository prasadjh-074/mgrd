import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger, setActiveScene } from "@/lib/motion";

const MQ = {
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
};

// Scoped gsap context per scene: active-scene tracking, optional scroll choreography, next-image pre-decode.
export function useScene(ref, index, build, preload = []) {
  useLayoutEffect(() => {
    const el = ref.current;
    const mm = gsap.matchMedia(el);
    mm.add(MQ, (ctx) => {
      const { desktop, reduce } = ctx.conditions;
      ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setActiveScene(index),
      });
      if (!reduce && build) build({ desktop, el, q: gsap.utils.selector(el) });
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        preload.forEach((src) => {
          const img = new Image();
          img.src = src;
          if (img.decode) img.decode().catch(() => {});
        });
        io.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);

    return () => {
      mm.revert();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export const pinned = (desktop, stage, length, scrub = 0.6) =>
  desktop
    ? { trigger: stage, start: "top top", end: `+=${length}%`, pin: true, scrub, anticipatePin: 1 }
    : { trigger: stage, start: "top 70%", end: "bottom 55%", scrub: 0.5 };
