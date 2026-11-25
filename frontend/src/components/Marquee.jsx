import { SCENES } from "@/lib/scenes";

const ITEMS = [...SCENES.map((s) => `${s.name} ${s.time}`), "ಎಂ.ಜಿ ರಸ್ತೆ", "Drop 001", "240 GSM"];

export const Marquee = () => (
  <div className="marquee" aria-hidden="true" data-testid="editorial-marquee">
    <div className="marquee-track">
      {[0, 1].map((k) => (
        <span key={k}>
          {ITEMS.map((t) => (
            <i key={t}>{t}</i>
          ))}
        </span>
      ))}
    </div>
  </div>
);
