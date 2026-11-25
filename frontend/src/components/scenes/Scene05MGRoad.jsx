import { useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion";
import { useScene } from "@/hooks/useScene";
import { ASSETS } from "@/lib/scenes";
import { Art, Caption, Crop } from "@/components/Art";
import { DepartureBoard } from "@/components/DepartureBoard";
import { ShopReveal } from "@/components/ShopReveal";

export default function Scene05MGRoad() {
  const ref = useRef(null);

  useScene(ref, 5, ({ desktop, el, q }) => {
    const open = q(".s5-open")[0];
    const show = (self) => gsap.set(open, { autoAlpha: self.progress > 0 ? 1 : 0 });

    // Scene 4's expanded panel covers this frame until the match-cut completes.
    gsap.set(open, { autoAlpha: 0 });
    ScrollTrigger.create({ trigger: el, start: "top top", end: "max", onToggle: show, onUpdate: show, onRefresh: show });

    gsap.fromTo(
      q(".s5-open .panel-art"),
      { scale: 1 },
      { scale: 1.14, transformOrigin: "50% 56%", ease: "none", scrollTrigger: { trigger: open, start: "top top", end: "bottom top", scrub: true } },
    );
    gsap
      .timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: open, start: "top top", end: "+=45%", scrub: 0.4 } })
      .fromTo(q(".s5-open .panel-caption"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0)
      .fromTo(q(".s5-open .inset-a"), { xPercent: desktop ? 150 : 60, rotate: 8 }, { xPercent: 0, rotate: 3, duration: 0.6 }, 0.3);

    gsap.fromTo(
      q(".board-token"),
      { rotationY: 180 },
      { rotationY: 0, ease: "power2.out", scrollTrigger: { trigger: q(".board")[0], start: "top 90%", end: "top 45%", scrub: true } },
    );

    const shop = q(".shop-stage")[0];
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: desktop
          ? { id: "shop", trigger: shop, start: "top top", end: "+=150%", pin: true, scrub: 0.5, anticipatePin: 1 }
          : { id: "shop", trigger: q(".shop-window")[0], start: "top 70%", end: "top 12%", scrub: 0.4 },
      })
      .fromTo(q(".shutter"), { y: 0, yPercent: 0 }, { yPercent: -101, duration: 0.6, ease: "power1.inOut" }, 0)
      .fromTo(q(".shop-sfx"), { opacity: 0, xPercent: -12 }, { opacity: 1, xPercent: 0, duration: 0.15 }, 0.12)
      .fromTo(q(".shop-ink"), { opacity: 1 }, { opacity: 0, duration: 0.3 }, 0.52)
      .fromTo(q(".product > *"), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.035 }, 0.5)
      .to({}, { duration: 0.08 });
  });

  return (
    <section className="scene scene-05" id="scene-5" ref={ref} data-testid="scene-5" aria-label="Scene 5: MG Road, after dark">
      <div className="s5-open">
        <div className="panel-frame tone">
          <div className="panel-art">
            <Art className="cover" src={ASSETS.mgRoad} alt="Black-ink illustration: the wearer stands with their back to us under the MG Road metro viaduct at night, the MGRD monogram on the back of the tee." />
          </div>
        </div>
        <div className="panel-inset inset-a">
          <Crop src={ASSETS.mgRoad} alt="Close-up: the monogram printed on the back of the tee." fx={0.505} fy={0.54} zoom={5} />
          <span className="inset-tag">Back print</span>
        </div>
        <Caption n={5} time="20:30" place="MG Road" part="After dark">
          Last stop. The road the label is named after, and the viaduct that runs down its spine.
        </Caption>
        <div className="guide" aria-hidden="true" />
      </div>

      <DepartureBoard />
      <ShopReveal />
    </section>
  );
}
