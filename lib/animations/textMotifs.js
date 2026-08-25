/**
 * 2D typography motions only (no perspective / 3D).
 * { from, enter, hold, exit }
 */

export const textMotions = {
  verticalToHorizontal: {
    from: {
      opacity: 0,
      scale: 0.6,
      rotation: -90,
      y: 24,
      transformOrigin: "50% 50%",
    },
    enter: { opacity: 1, scale: 1, rotation: 0, y: 0 },
    hold: { opacity: 1, scale: 1.14 },
    exit: { opacity: 0, scale: 0.78, y: -28, rotation: 8 },
  },

  horizontalToVertical: {
    from: {
      opacity: 0,
      scale: 0.75,
      rotation: 0,
      x: 48,
      transformOrigin: "50% 50%",
    },
    enter: { opacity: 1, scale: 1, x: 0 },
    hold: { opacity: 1, scale: 1.06, rotation: -90 },
    exit: { opacity: 0, scale: 1.2, rotation: -90, y: -16 },
  },

  opacityPulse: {
    from: { opacity: 0, scale: 1.28 },
    enter: { opacity: 0.4, scale: 1.1 },
    hold: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },

  growShrink: {
    from: { opacity: 0, scale: 0.45, y: 36 },
    enter: { opacity: 0.75, scale: 1.22, y: 0 },
    hold: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.7, y: -32 },
  },

  riseTighten: {
    from: { opacity: 0, y: 64, scaleX: 1.2, scaleY: 0.88 },
    enter: { opacity: 1, y: 0, scaleX: 1, scaleY: 1 },
    hold: { opacity: 1, scale: 1.08 },
    exit: { opacity: 0, y: -40, scaleX: 0.92 },
  },
};

/** On small screens, skip 90° rotations that clip off-screen. */
const mobileAliases = {
  verticalToHorizontal: "growShrink",
  horizontalToVertical: "riseTighten",
};

export const motionCycle = [
  "verticalToHorizontal",
  "growShrink",
  "horizontalToVertical",
  "opacityPulse",
  "riseTighten",
];

export function getMotion(index, isMobile = false) {
  let key = motionCycle[index % motionCycle.length];
  if (isMobile && mobileAliases[key]) key = mobileAliases[key];
  return textMotions[key];
}

export function resolveMotion(motionKey, isMobile = false) {
  const key =
    isMobile && mobileAliases[motionKey] ? mobileAliases[motionKey] : motionKey;
  return textMotions[key] || textMotions.growShrink;
}
