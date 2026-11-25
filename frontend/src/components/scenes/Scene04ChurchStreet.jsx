import { useRef } from "react";
import { gsap } from "@/lib/motion";
import { useScene } from "@/hooks/useScene";
import { ASSETS } from "@/lib/scenes";
import { Art, Caption, Crop } from "@/components/Art";

// Blank bottom panel of the printed comic page, as fractions of the page image.
const PANEL = { x: 0.519, y: 0.603, w: 0.283, h: 0.176 };

export default function Scene04ChurchStreet() {
  const ref = useRef(null);

  useScene(
    ref,
    4,
    ({ desktop, q }) => {
      const stage = q(".stage")[0];
      const comic = q(".comic")[0];
      const rect = () => ({
        l: comic.offsetLeft + comic.offsetWidth * PANEL.x,
        t: comic.offsetTop + comic.offsetHeight * PANEL.y,
        w: comic.offsetWidth * PANEL.w,
        h: comic.offsetHeight * PANEL.h,
      });

      gsap.fromTo(
        [comic, q(".match-panel")[0], q(".panel-caption")[0], q(".inset-a")[0]],
        { opacity: 0 },
        { opacity: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top 85%", end: "top 20%", scrub: true } },
      );

      gsap
        .timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: desktop ? "+=220%" : "+=140%",
            pin: true,
            scrub: desktop ? 0.5 : true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(q(".sfx"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.1, ease: "none" }, 0.02)
        .fromTo(
          q(".match-panel"),
          { left: () => rect().l, top: () => rect().t, width: () => rect().w, height: () => rect().h },
          { left: -8, top: -8, width: () => stage.offsetWidth + 16, height: () => stage.offsetHeight + 16, duration: 0.72 },
          0.14,
        )
        .fromTo(
          q(".match-cam"),
          {
            xPercent: -50,
            yPercent: -50,
            scale: () => Math.max(rect().w / stage.offsetWidth, rect().h / stage.offsetHeight) * 1.06,
          },
          { xPercent: -50, yPercent: -50, scale: 1, duration: 0.72 },
          0.14,
        )
        .to({}, { duration: 0.14 });
    },
    [ASSETS.tee],
  );

  return (
    <section className="scene scene-04" id="scene-4" ref={ref} data-testid="scene-4" aria-label="Scene 4: Church Street, dusk">
      <div className="stage">
        <div className="panel-art comic">
          <Art src={ASSETS.church} alt="Black-ink illustration: a thumb turns the page of a secondhand comic at a Church Street bookstall." />
        </div>

        <div className="panel-inset inset-a">
          <Crop src={ASSETS.church} alt="Close-up: a thumb on the edge of the comic's page." fx={0.86} fy={0.54} zoom={3} ax={0.6} ratio={848 / 1264} />
          <span className="inset-tag">Page 46</span>
        </div>

        <Caption n={4} time="17:55" place="Church Street" part="Dusk">
          A secondhand comic, thumbed soft. In the last panel, somebody is standing under the viaduct in a tee
          you recognise.
        </Caption>
        <div className="sfx" aria-hidden="true">Flip</div>

        <div className="panel-frame match-panel" data-testid="match-cut-panel">
          <div className="match-cam">
            <Art className="cover" src={ASSETS.mgRoad} alt="Printed manga panel: the wearer seen from behind under the MG Road metro viaduct." />
          </div>
        </div>
        <div className="guide" aria-hidden="true" />
      </div>
    </section>
  );
}
