import { useState } from "react";

export const Art = ({ src, alt = "", eager = false, className = "" }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`art-missing ${className}`} role="img" aria-label={alt}>
        <span>{src.split("/").pop()}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      fetchPriority={eager ? "high" : "auto"}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
};

// Close-up cut from the same illustration: focus point (fx, fy) lands on anchor (ax, ay) at the given zoom.
export const Crop = ({ src, alt, fx, fy, zoom, ax = 0.5, ay = 0.5, ratio = 3 / 2, eager }) => (
  <div className="crop">
    <div
      className="crop-img"
      style={{
        width: `${zoom * 100}%`,
        aspectRatio: ratio,
        left: `${ax * 100}%`,
        top: `${ay * 100}%`,
        transform: `translate(${-fx * 100}%, ${-fy * 100}%)`,
      }}
    >
      <Art src={src} alt={alt} eager={eager} />
    </div>
  </div>
);

export const Caption = ({ n, time, place, part, children }) => (
  <div className="panel-caption" data-testid={`scene-${n}-caption`}>
    <span className="stamp">
      {time} IST <i>/</i> 0{n}
    </span>
    <h2 className="loc">
      {place}
      <em>{part}</em>
    </h2>
    <p className="copy">{children}</p>
  </div>
);
