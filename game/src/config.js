// Turkey Run — shared tuning and stage data.
// A turkey sprints from the farmyard, through the barn, into the kitchen,
// outrunning the farmer and dodging ovens and carving knives to reach freedom.
export const GAME = {
  width: 1280,
  height: 720,
  groundY: 600,
  gravity: 0.62,
  jumpVel: -15.5,
  dashVel: 22,
  dashTime: 14,
  baseSpeed: 7.2,
  maxSpeed: 12.5,
  escapeDistance: 3000,
  startLives: 3,
};

export const STAGES = [
  {
    name: 'THE FARMYARD',
    from: 0,
    to: 1000,
    sky: ['#ffd9a0', '#ff9e5e'],
    ground: '#8a5a2b',
    grass: '#7fae4c',
    accent: '#c94f2e',
    spawnGap: 380,
    knifeRate: 0.012,
  },
  {
    name: 'THE BARN',
    from: 1000,
    to: 2000,
    sky: ['#e8b06a', '#a05a2a'],
    ground: '#6b4423',
    grass: '#c98f3d',
    accent: '#7a2e1d',
    spawnGap: 320,
    knifeRate: 0.02,
  },
  {
    name: 'THE KITCHEN',
    from: 2000,
    to: 3000,
    sky: ['#f7e3c0', '#d98a4a'],
    ground: '#5a3a22',
    grass: '#e0c090',
    accent: '#b03020',
    spawnGap: 260,
    knifeRate: 0.028,
  },
];

export function stageAt(distance) {
  for (const s of STAGES) if (distance >= s.from && distance < s.to) return s;
  return STAGES[STAGES.length - 1];
}

export const COLORS = {
  turkeyBody: '#8a5a2b',
  turkeyWing: '#6b4423',
  turkeyHead: '#c94f2e',
  turkeyWattle: '#d92626',
  turkeyBeak: '#f2a007',
  turkeyTail: '#5a3a1a',
  farmerOveralls: '#2e5fa3',
  farmerShirt: '#d94f2e',
  farmerHat: '#f2d06b',
  corn: '#ffd23e',
  knifeBlade: '#d8dee6',
  knifeHandle: '#3a2a1a',
  ovenBody: '#4a4a52',
  ovenGlow: '#ff7a1a',
};
