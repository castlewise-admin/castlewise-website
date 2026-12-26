export type OrbitNode = {
  key: string;
  title: string;
  description: string;
  /** Degrees from center; -90 is top */
  angle: number;
};

export const ORBIT_CX = 380;
export const ORBIT_CY = 320;
export const ORBIT_R = 250;
export const NODE_RADIUS = 52;
export const STAGE_W = 760;
export const STAGE_H = 640;

export const ORBIT_NODES: OrbitNode[] = [
  {
    key: "soc",
    title: "Societies",
    description: "Access to verified developers",
    angle: -90,
  },
  {
    key: "dev",
    title: "Developers",
    description: "Access to qualified business opportunities",
    angle: -18,
  },
  {
    key: "inv",
    title: "Investors",
    description: "Access to secured real estate investment opportunities",
    angle: 54,
  },
  {
    key: "land",
    title: "Landowners",
    description: "Access to verified developers",
    angle: 126,
  },
  {
    key: "ch",
    title: "Channel Partners",
    description: "Access to qualified business opportunities & verified developers",
    angle: 198,
  },
];
