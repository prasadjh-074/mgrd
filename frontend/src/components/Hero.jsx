import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useScene } from "@/hooks/useScene";
import { scrollToElement } from "@/lib/motion";
import { ASSETS, SCENES } from "@/lib/scenes";
import { Crop } from "@/components/Art";

const LINES = ["One tee.", "Five stops.", "One day in", "Bengaluru."];
const EASE = [0.16, 1, 0.3, 1];

export const Hero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useScene(ref, 0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 6]), { stiffness: 80, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -6]), { stiffness: 80, damping: 16 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stackY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section className="hero" id="top" ref={ref} onMouseMove={reduce ? undefined : onMove} data-testid="hero">
      {!reduce && (
        <motion.div
          className="curtain"
          aria-hidden="true"
          initial={{ y: 0 }}
          animate={{ y: "-101%" }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.76, 0, 0.24, 1] }}
        >
          <img src={ASSETS.monogram} alt="" />
        </motion.div>
      )}

      <p className="hero-meta">
        <span>Vol. 01</span>
        <span>Drop 001</span>
        <span className="kn">ಎಂ.ಜಿ ರಸ್ತೆ</span>
      </p>

      <div className="hero-copy">
        <h1 className="hero-title" data-testid="hero-title">
          {LINES.map((line, i) => (
            <span className="line" key={line}>
              <motion.span
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 1.05 + i * 0.13, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="hero-sub"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.75, ease: EASE }}
        >
          A black-ink lookbook for MGRD. One protagonist, the same oversized tee, from KR Market at dawn to
          MG Road after dark.
        </motion.p>
      </div>

      <motion.div className="hero-stack" style={{ y: stackY }} aria-hidden="true">
        <motion.div
          className="hero-tilt"
          style={reduce ? undefined : { rotateX, rotateY }}
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: EASE }}
        >
          <div className="hs hs-1 tone">
            <Crop src={ASSETS.krMarket} fx={0.52} fy={0.5} zoom={1.25} eager />
          </div>
          <div className="hs hs-2">
            <Crop src={ASSETS.krMarket} fx={0.8} fy={0.36} zoom={4} eager />
          </div>
          <div className="hs hs-3">
            <Crop src={ASSETS.krMarket} fx={0.31} fy={0.55} zoom={3.4} eager />
          </div>
          <img className="hs-token" src={ASSETS.monogram} alt="" />
        </motion.div>
      </motion.div>

      <nav className="hero-index" aria-label="Scenes">
        {SCENES.map((s, i) => (
          <motion.button
            key={s.n}
            onClick={() => scrollToElement(`#scene-${s.n}`)}
            data-testid={`hero-scene-link-${s.n}`}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.9 + i * 0.07, ease: EASE }}
          >
            <span>{s.time}</span>
            <b>{s.name}</b>
            <i>{s.part}</i>
          </motion.button>
        ))}
      </nav>
    </section>
  );
};
