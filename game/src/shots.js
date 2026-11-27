// Turkey Run — deterministic screenshot poses for ?shot=.
// Each pose sets the world, turkey and hazards to a fixed, readable scene
// and exposes window.__shotReady when the frame is ready to capture.
import { GAME } from './config.js';

export function applyShot(name, g) {
  const { state, turkey, hazards, world } = g;
  if (name === 'title') {
    state.screen = 'title';
    state.t = 12;
    return;
  }
  if (name === 'play') {
    state.screen = 'play';
    state.distance = 640;
    state.score = 1240;
    state.corn = 6;
    state.lives = 3;
    state.t = 40;
    world.scroll = 640;
    turkey.x = 300;
    turkey.y = GAME.groundY - 130; // mid-jump over a fence
    turkey.vy = -4;
    turkey.onGround = false;
    hazards.items = [
      { kind: 'fence', x: 480, y: GAME.groundY - 46, w: 26, h: 46, vy: 0, vx: 0, passed: false, seed: 1 },
      { kind: 'hay', x: 700, y: GAME.groundY - 52, w: 64, h: 52, vy: 0, vx: 0, passed: false, seed: 2 },
      { kind: 'corn', x: 560, y: GAME.groundY - 160, w: 26, h: 26, vy: 0, vx: 0, passed: false, seed: 3 },
      { kind: 'corn', x: 604, y: GAME.groundY - 160, w: 26, h: 26, vy: 0, vx: 0, passed: false, seed: 4 },
      { kind: 'knife', x: 920, y: 200, w: 18, h: 70, vy: 9, vx: 0, passed: false, seed: 5 },
      { kind: 'oven', x: 1040, y: GAME.groundY - 84, w: 70, h: 84, vy: 0, vx: 0, passed: false, seed: 6 },
    ];
    hazards.farmerX = 90; // farmer closing in behind
    return;
  }
  if (name === 'kitchen') {
    state.screen = 'play';
    state.distance = 2350;
    state.score = 4820;
    state.corn = 14;
    state.lives = 1;
    state.t = 80;
    world.scroll = 2350;
    state.farmerClose = true;
    hazards.items = [
      { kind: 'oven', x: 380, y: GAME.groundY - 84, w: 70, h: 84, vy: 0, vx: 0, passed: false, seed: 7 },
      { kind: 'cleaver', x: 620, y: GAME.groundY - 130, w: 46, h: 46, vy: 0, vx: 0, passed: false, seed: 8, spin: 0.8 },
      { kind: 'knife', x: 820, y: 240, w: 18, h: 70, vy: 9, vx: 0, passed: false, seed: 9 },
      { kind: 'oven', x: 1000, y: GAME.groundY - 84, w: 70, h: 84, vy: 0, vx: 0, passed: false, seed: 10 },
      { kind: 'corn', x: 540, y: GAME.groundY - 110, w: 26, h: 26, vy: 0, vx: 0, passed: false, seed: 11 },
    ];
    hazards.farmerX = 90;
    return;
  }
  if (name === 'end') {
    state.screen = 'end';
    state.escaped = true;
    state.score = 7310;
    state.distance = 3000;
    state.corn = 21;
    state.lives = 2;
    state.t = 20;
    world.scroll = 3000;
    return;
  }
  // Unknown pose: fall back to the title screen.
  state.screen = 'title';
}
