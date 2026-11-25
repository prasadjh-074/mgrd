const A = `${process.env.PUBLIC_URL}/assets`;

export const ASSETS = {
  monogram: `${A}/MGRD-black-monogram.png`,
  krMarket: `${A}/01-kr-market.webp`,
  darshini: `${A}/02-darshini.webp`,
  cubbon: `${A}/03-cubbon-park.webp`,
  church: `${A}/04-church-street.webp`,
  mgRoad: `${A}/05-mg-road.webp`,
  tee: `${A}/tee-real-product.webp`,
};

export const SCENES = [
  { n: 1, time: "05:45", name: "KR Market", part: "Dawn" },
  { n: 2, time: "08:15", name: "Darshini", part: "Morning" },
  { n: 3, time: "13:40", name: "Cubbon Park", part: "Rain" },
  { n: 4, time: "17:55", name: "Church Street", part: "Dusk" },
  { n: 5, time: "20:30", name: "MG Road", part: "After dark" },
];

// Token rotation (in half-turns) per active section: cover, then scenes 1-5. Scene 5 lands face-forward.
export const TOKEN_FLIPS = [0, 1, 2, 3, 4, 6];
