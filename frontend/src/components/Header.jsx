import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { gsap, prefersReducedMotion, scrollToDrop, scrollToY, useActiveScene } from "@/lib/motion";
import { ASSETS, SCENES, TOKEN_FLIPS } from "@/lib/scenes";

export const Header = () => {
  const active = useActiveScene();
  const inner = useRef(null);
  const scene = SCENES[active - 1];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.to(inner.current, {
      rotationY: TOKEN_FLIPS[active] * 180,
      duration: 0.55,
      ease: "power3.inOut",
      overwrite: true,
    });
  }, [active]);

  return (
    <header className="hdr" data-testid="site-header">
      <button className="token" onClick={() => scrollToY(0)} aria-label="MGRD — back to cover" data-testid="header-token">
        <span className="token-inner" ref={inner}>
          <img className="token-face" src={ASSETS.monogram} alt="" width="44" height="44" />
          <span className="token-face token-back" aria-hidden="true">
            0{active}
          </span>
        </span>
      </button>

      <p className="hdr-track" data-testid="scene-tracker" aria-live="polite">
        {scene ? (
          <>
            <b>0{scene.n}/05</b> {scene.name} <span>{scene.time} IST</span>
          </>
        ) : (
          <>
            <b>Vol. 01</b> Bengaluru <span>ಎಂ.ಜಿ ರಸ್ತೆ</span>
          </>
        )}
      </p>

      <button className="cta" onClick={scrollToDrop} data-testid="shop-the-drop-cta">
        Shop the drop <ArrowDownRight size={18} strokeWidth={2.5} aria-hidden="true" />
      </button>
    </header>
  );
};
