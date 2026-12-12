// Positions are fractions of assets/portrait.webp (x: 0 left → 1 right, y: 0 top → 1 bottom).
// Press D on the site to see them drawn, or C to re-mark eyes and chin.
window.PORTRAIT_SETTINGS = {
  eyes: [
    { x: 0.252, y: 0.238, w: 0.085, h: 0.036 },
    { x: 0.462, y: 0.256, w: 0.095, h: 0.040 }
  ],
  face: { x: 0.385, y: 0.35, w: 0.2, h: 0.27 },
  wind: { x: 1, y: -0.2 },
  body: [[[0, 0.86], [0.2, 0.84], [0.22, 1], [0, 1]], [[0.55, 0.85], [1, 0.82], [1, 1], [0.55, 1]]],
  hand: [],
  fingers: []
};
