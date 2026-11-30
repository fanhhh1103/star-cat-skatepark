// 100% Original Sunlit Anime Sky-Island Skatepark Palette & Track Metrics (Clean, Universal, Meme-Free)

export const PALETTE = {
  skyTop: 0x2663eb,         // Rich Makoto-Shinkai summer cobalt zenith
  skyMid: 0x6ec3ff,         // Crisp bright sky azure
  skyHorizon: 0xffdfe8,     // Warm golden-sakura horizon haze
  concreteWarm: 0xfbf4e9,
  concreteLight: 0xfffcf7,
  shadowBlue: 0x8584d8,     // Cool lavender-indigo cel shadow fill
  inkDark: 0x1a1530,        // Deep plum-ink comic line
  neonBlue: 0x4568ff,
  neonPurple: 0x8858ff,
  neonPink: 0xff5ca8,
  neonCyan: 0x20e0d0,
  neonYellow: 0xffdf3b,
  neonOrange: 0xff7a45,
  mintGreen: 0x46e0a0,
  peachCoral: 0xff8a7a,
  woodWarm: 0xd99b62,
  dashboardCream: 0xfbf8f1,
  shadowBlob: 0x1a1530,
  truckSilver: 0xdbe2f0,
  ledGold: 0xffe44d,
};

export const TRACK = {
  startZ: 4,
  dropOffZ: -4.5,
  deckHeight: 4.8,
  plazaY: 0,
  globePos: { x: 0, y: 12.2, z: -176 },
  globeRadius: 7.8,
  endZ: -195,
};

// Clean Universal Arcade Skatepark Grind Rails
export const RAILS = [
  {
    id: 'rail-billboard',
    title: '50-50 BILLBOARD GRIND!',
    subtitle: 'HIGH LINE · +1,500 PTS',
    color: 0xff7a45,
    start: { x: -7.2, y: 4.1, z: -42 },
    end: { x: -7.2, y: 4.1, z: -64 },
  },
  {
    id: 'rail-plaza',
    title: 'STARLIGHT RAIL GRIND!',
    subtitle: 'CLEAN BALANCE · +1,000 PTS',
    color: 0x20e0d0,
    start: { x: 3.4, y: 1.45, z: -26 },
    end: { x: 3.4, y: 1.45, z: -43 },
  },
  {
    id: 'rail-bowl',
    title: 'NEON LIP GRIND!',
    subtitle: 'SKYLINE CURVE · +2,200 PTS',
    color: 0x8858ff,
    start: { x: 8.6, y: 3.4, z: -102 },
    end: { x: 6.4, y: 3.4, z: -132 },
  },
  {
    id: 'rail-finale',
    title: 'FINAL APPROACH GRIND!',
    subtitle: 'STAR GATE COMBO · +1,800 PTS',
    color: 0xff5ca8,
    start: { x: -3.2, y: 1.5, z: -136 },
    end: { x: -1.4, y: 1.5, z: -156 },
  },
];

// Analytical Ramps & Kickers (crisp zero-tunneling collisions)
export const RAMPS = [
  { id: 'drop-ramp', xMin: -5.5, xMax: 5.5, zStart: -4.5, zEnd: -15.5, yStart: 4.8, yEnd: 0, kind: 'slope' },
  { id: 'left-kicker', xMin: -10.5, xMax: -4.2, zStart: -31, zEnd: -42, yStart: 0, yEnd: 4.0, kind: 'kicker' },
  { id: 'left-land', xMin: -10.5, xMax: -4.2, zStart: -64, zEnd: -73, yStart: 3.6, yEnd: 0, kind: 'slope' },
  { id: 'funbox-up', xMin: -3.8, xMax: 3.8, zStart: -78, zEnd: -84, yStart: 0, yEnd: 2.3, kind: 'kicker' },
  { id: 'funbox-top', xMin: -3.8, xMax: 3.8, zStart: -84, zEnd: -89, yStart: 2.3, yEnd: 2.3, kind: 'flat' },
  { id: 'funbox-down', xMin: -3.8, xMax: 3.8, zStart: -89, zEnd: -95, yStart: 2.3, yEnd: 0, kind: 'slope' },
  { id: 'bowl-kicker', xMin: 4.5, xMax: 12.2, zStart: -93, zEnd: -102, yStart: 0, yEnd: 3.3, kind: 'kicker' },
  { id: 'mega-kicker', xMin: -4.2, xMax: 4.2, zStart: -116, zEnd: -125, yStart: 0, yEnd: 3.2, kind: 'boost' },
];

// 18 Golden Collectible Stars guiding players along the coolest skate lines & rails!
export const STAR_COINS = [
  // Drop-in line
  [0, 3.6, -9.5], [0, 1.4, -17], [-3.2, 1.4, -24],
  // Left billboard kicker + rail arc
  [-7.2, 2.8, -36], [-7.2, 5.4, -47], [-7.2, 5.4, -55], [-7.2, 5.4, -62],
  // Right plaza rail option
  [3.4, 2.7, -31], [3.4, 2.7, -39],
  // Center funbox pyramid jump
  [0, 3.8, -84], [0, 4.2, -88],
  // Right neon bowl rail line
  [8.2, 4.7, -108], [7.6, 4.7, -117], [6.9, 4.7, -126],
  // Mega kicker airborne arc
  [0, 5.8, -128], [0, 4.5, -135],
  // Final sprint to the Star Planet
  [-2.2, 2.8, -146], [0, 1.5, -162],
];
