import { useRef } from "react";
import { gsap } from "@/lib/motion";
import { pinned, useScene } from "@/hooks/useScene";
import { ASSETS } from "@/lib/scenes";
import { Art, Caption, Crop } from "@/components/Art";

export default function Scene03CubbonPark() {
  const ref = useRef(null);

  useScene(
    ref,
    3,
    ({ desktop, q }) => {
      const stage = q(".stage")[0];

      gsap.fromTo(
        q(".panel-frame"),
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: stage, start: "top 85%", end: desktop ? "top top" : "top 35%", scrub: true },
        },
      );

      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: pinned(desktop, stage, 250, 1.6) })
        .fromTo(q(".panel-art"), { scale: 1.16 }, { scale: 1, transformOrigin: "50% 88%", duration: 1 }, 0)
        .fromTo(q(".panel-caption"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.12 }, 0.1)
        .fromTo(q(".drop"), { top: "38%", opacity: 0 }, { top: "84%", opacity: 1, duration: 0.14, ease: "power2.in" }, 0.42)
        .to(q(".drop"), { opacity: 0, duration: 0.01 }, 0.56)
        .fromTo(q(".ripple"), { scale: 0, opacity: 1 }, { scale: 1, opacity: 0, duration: 0.28, stagger: 0.05, ease: "power1.out" }, 0.56)
        .fromTo(q(".sfx"), { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.56)
        .fromTo(q(".inset-a"), { xPercent: desktop ? 150 : 60, rotate: 7 }, { xPercent: 0, rotate: 2, duration: 0.18, ease: "power2.out" }, 0.7)
        .to({}, { duration: 0.1 });
    },
    [ASSETS.church, ASSETS.mgRoad],
  );

  return (
    <section className="scene scene-03 s-flow" id="scene-3" ref={ref} data-testid="scene-3" aria-label="Scene 3: Cubbon Park, rain">
      <div className="stage">
        <div className="panel-frame tone">
          <div className="panel-art-fit">
            <div className="panel-art">
              <Art src={ASSETS.cubbon} alt="Black-ink illustration: rain under the canopy of Cubbon Park, the wearer's sneakers reflected in a puddle on the path." />
              <span className="drop" />
              <span className="ripple r1" />
              <span className="ripple r2" />
              <span className="ripple r3" />
            </div>
          </div>
        </div>

        <div className="panel-inset inset-a">
          <Crop src={ASSETS.cubbon} alt="Close-up: sneakers and their reflection in the rainwater." fx={0.63} fy={0.82} zoom={3} ay={0.66} />
          <span className="inset-tag">Reflection</span>
        </div>

        <Caption n={3} time="13:40" place="Cubbon Park" part="Rain">
          The rain arrives without warning, the way it does here. One drop. Then the whole park goes quiet.
        </Caption>
        <div className="sfx" aria-hidden="true">Plip</div>
      </div>
      <p className="page-turn" aria-hidden="true">Turn the page</p>
    </section>
  );
}
