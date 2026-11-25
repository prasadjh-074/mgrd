import { useRef } from "react";
import { gsap } from "@/lib/motion";
import { pinned, useScene } from "@/hooks/useScene";
import { ASSETS } from "@/lib/scenes";
import { Art, Caption, Crop } from "@/components/Art";

export default function Scene02Darshini() {
  const ref = useRef(null);

  useScene(
    ref,
    2,
    ({ desktop, q }) => {
      const stage = q(".stage")[0];

      gsap.fromTo(
        q(".panel-frame"),
        { clipPath: "inset(16% 10% 16% 10%)" },
        {
          clipPath: "inset(-4% -4% -4% -4%)",
          ease: "none",
          scrollTrigger: { trigger: stage, start: "top 85%", end: desktop ? "top top" : "top 30%", scrub: true },
        },
      );

      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(desktop, stage, 160) })
        .fromTo(q(".panel-art"), { scale: 1 }, { scale: 1.14, transformOrigin: "50% 62%", duration: 1 }, 0)
        .fromTo(q(".pour"), { scaleY: 0 }, { scaleY: 1, duration: 0.46 }, 0.05)
        .fromTo(q(".sfx"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.12 }, 0.2)
        .fromTo(q(".inset-a"), { yPercent: 150, rotate: 8 }, { yPercent: 0, rotate: 3, duration: 0.28, ease: "power2.out" }, 0.22)
        .fromTo(q(".wisp"), { yPercent: 35, opacity: 0 }, { yPercent: -30, opacity: 1, duration: 0.4, stagger: 0.05 }, 0.48)
        .fromTo(
          q(".steam-blob"),
          { scale: 0.1, opacity: 0 },
          { scale: desktop ? 14 : 2.6, opacity: desktop ? 1 : 0.9, duration: 0.36, stagger: 0.03, ease: "power1.in" },
          0.6,
        )
        .to({}, { duration: 0.02 });
    },
    [ASSETS.cubbon],
  );

  return (
    <section className="scene scene-02 s-flow" id="scene-2" ref={ref} data-testid="scene-2" aria-label="Scene 2: Darshini, morning">
      <div className="stage">
        <div className="panel-frame tone">
          <div className="panel-art-fit">
            <div className="panel-art">
              <Art src={ASSETS.darshini} alt="Black-ink illustration: at a darshini counter, filter coffee is poured from a steel tumbler held high into a dabara below." />
              <span className="pour" />
            </div>
          </div>
        </div>

        <div className="panel-inset inset-a">
          <Crop src={ASSETS.darshini} alt="Close-up: the steel coffee filter on the counter." fx={0.31} fy={0.46} zoom={3.2} />
          <span className="inset-tag">Decoction</span>
        </div>

        <Caption n={2} time="08:15" place="Darshini" part="Morning">
          Standing room only. The coffee is poured from a height so it cools on the way down. Nobody sits.
          Nobody needs to.
        </Caption>
        <div className="sfx" aria-hidden="true">Glug</div>

        <div className="steam" aria-hidden="true">
          <svg className="wisps" viewBox="0 0 200 200" preserveAspectRatio="none">
            <path className="wisp" d="M60 200 C40 160 85 140 62 100 C42 66 80 40 64 0" />
            <path className="wisp" d="M104 200 C126 158 82 132 106 92 C128 56 90 36 108 0" />
            <path className="wisp" d="M146 200 C128 164 168 138 144 98 C124 62 160 34 142 0" />
          </svg>
          <span className="steam-blob b1" />
          <span className="steam-blob b2" />
          <span className="steam-blob b3" />
          <span className="steam-blob b4" />
        </div>
      </div>
    </section>
  );
}
