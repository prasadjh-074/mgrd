import { useRef } from "react";
import { gsap } from "@/lib/motion";
import { pinned, useScene } from "@/hooks/useScene";
import { ASSETS } from "@/lib/scenes";
import { Art, Caption, Crop } from "@/components/Art";

const FLOWERS = Array.from({ length: 17 }, (_, i) => ({ x: 30 + 11 * Math.sin(i * 0.8), y: 14 + i * 23 }));

const Garland = () => (
  <svg className="garland" viewBox="0 0 60 400" aria-hidden="true">
    <path
      d={`M30 0 ${FLOWERS.map((f) => `L${f.x.toFixed(1)} ${f.y}`).join(" ")}`}
      fill="none"
      stroke="#0B0B0C"
      strokeWidth="1.5"
    />
    {FLOWERS.map((f, i) => (
      <g key={i} transform={`translate(${f.x.toFixed(1)} ${f.y})`}>
        <circle r={i % 4 === 3 ? 11 : 8.5} fill="#F4F2EC" stroke="#0B0B0C" strokeWidth="2" strokeDasharray={i % 4 === 3 ? "4 2" : "none"} />
        <circle r="2.2" fill="#0B0B0C" />
      </g>
    ))}
  </svg>
);

export default function Scene01KRMarket() {
  const ref = useRef(null);

  useScene(
    ref,
    1,
    ({ desktop, q }) => {
      const stage = q(".stage")[0];
      const slide = desktop ? 170 : 60;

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
        .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(desktop, stage, 170) })
        .fromTo(q(".panel-art"), { scale: 1 }, { scale: 1.38, transformOrigin: "55% 56%", duration: 1 }, 0)
        .fromTo(q(".inset-a"), { xPercent: -slide, rotate: -9 }, { xPercent: 0, rotate: -3, duration: 0.3, ease: "power2.out" }, 0.08)
        .fromTo(q(".sfx"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.12 }, 0.3)
        .fromTo(q(".inset-b"), { xPercent: slide, rotate: 8 }, { xPercent: 0, rotate: 2, duration: 0.3, ease: "power2.out" }, 0.36)
        .fromTo(q(".garland"), { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.32 }, 0.66)
        .to({}, { duration: 0.02 });
    },
    [ASSETS.darshini],
  );

  return (
    <section className="scene scene-01 s-flow" id="scene-1" ref={ref} data-testid="scene-1" aria-label="Scene 1: KR Market, dawn">
      <div className="stage">
        <div className="panel-frame tone">
          <div className="panel-art-fit">
            <div className="panel-art">
              <Art src={ASSETS.krMarket} alt="Black-ink illustration: under the awnings of KR Market's flower stalls at dawn, a flower seller threads a garland as the wearer reaches for it." eager />
            </div>
          </div>
        </div>

        <div className="panel-inset inset-a">
          <Crop src={ASSETS.krMarket} alt="Close-up: the flower seller's fingers threading a jasmine garland." fx={0.31} fy={0.56} zoom={3.6} eager />
          <span className="inset-tag">Her hands</span>
        </div>
        <div className="panel-inset inset-b">
          <Crop src={ASSETS.krMarket} alt="Close-up: the wearer's sleeve and hand taking the garland." fx={0.66} fy={0.49} zoom={3.4} eager />
          <span className="inset-tag">His sleeve</span>
        </div>

        <Caption n={1} time="05:45" place="KR Market" part="Dawn">
          Under the tarpaulins the city is already awake. She threads jasmine without looking down. The first
          thing the tee touches today is flowers.
        </Caption>
        <div className="sfx" aria-hidden="true">Fwip</div>
        <Garland />
      </div>
    </section>
  );
}
