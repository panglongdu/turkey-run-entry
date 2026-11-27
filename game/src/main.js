// Turkey Run — game loop, state machine, input and screenshot poses.
import { GAME, STAGES } from './config.js';
import { Turkey } from './turkey.js';
import { World } from './world.js';
import { Hazards } from './hazards.js';
import { drawHud, drawTitle, drawEnd } from './hud.js';
import { SoundBank } from './audio.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = GAME.width;
canvas.height = GAME.height;

const state = {
  screen: 'title', // title | play | end
  score: 0,
  distance: 0,
  lives: GAME.startLives,
  corn: 0,
  speed: GAME.baseSpeed,
  farmerClose: false,
  escaped: false,
  t: 0,
};

const turkey = new Turkey();
const world = new World();
const hazards = new Hazards();
const sounds = new SoundBank();
let lastTime = 0;
let farmerWarned = false;

function reset() {
  state.score = 0;
  state.distance = 0;
  state.lives = GAME.startLives;
  state.corn = 0;
  state.speed = GAME.baseSpeed;
  state.escaped = false;
  state.farmerClose = false;
  farmerWarned = false;
  turkey.x = 240;
  turkey.y = GAME.groundY - 64;
  turkey.vy = 0;
  turkey.dead = false;
  turkey.invuln = 0;
  hazards.reset();
  world.scroll = 0;
}

function startGame() {
  sounds.ensure();
  reset();
  state.screen = 'play';
  sounds.gobble();
}

function endGame(escaped) {
  state.screen = 'end';
  state.escaped = escaped;
  if (escaped) sounds.fanfare();
  else sounds.hit();
}

function onHit() {
  if (turkey.invuln > 0) return;
  state.lives--;
  turkey.invuln = 90;
  sounds.hit();
  if (state.lives <= 0) endGame(false);
}

function update(dt) {
  state.t += 1;
  if (state.screen !== 'play') return;
  // Speed grows with distance, dash adds a burst.
  state.speed = Math.min(GAME.maxSpeed, GAME.baseSpeed + state.distance / 600);
  const speed = turkey.dashTimer > 0 ? state.speed + 6 : state.speed;
  state.distance += speed * 0.35;
  state.score += Math.floor(speed * 0.35);
  world.scroll += speed;
  turkey.update(speed);
  hazards.update(state.distance, speed, turkey, state.t);
  state.farmerClose = hazards.farmerClose(turkey);
  if (state.farmerClose && !farmerWarned) {
    farmerWarned = true;
    sounds.alarm();
  }
  if (!state.farmerClose) farmerWarned = false;
  const result = hazards.collide(turkey.box());
  if (result === 'corn') {
    state.corn++;
    state.score += 25;
    sounds.corn();
  } else if (result === 'hit') {
    onHit();
  }
  if (state.distance >= GAME.escapeDistance) endGame(true);
}

function draw() {
  world.draw(ctx, state.distance, state.t);
  if (state.screen === 'title') {
    turkey.draw(ctx);
    drawTitle(ctx, state.t);
    return;
  }
  hazards.draw(ctx, state.t);
  turkey.draw(ctx);
  drawHud(ctx, state);
  if (state.screen === 'end') drawEnd(ctx, state);
}

function loop(ts) {
  const dt = Math.min(50, ts - lastTime || 16);
  lastTime = ts;
  // In screenshot-pose mode the scene is frozen so the pose stays exact.
  if (!shot) update(dt);
  draw();
  requestAnimationFrame(loop);
}

function onAction() {
  if (state.screen === 'title') startGame();
  else if (state.screen === 'end') startGame();
  else if (turkey.jump()) sounds.jump();
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); onAction(); }
  else if (e.code === 'ArrowDown') turkey.duck(true);
  else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { if (turkey.dash()) sounds.dash(); }
  else if (e.code === 'KeyR' && state.screen === 'end') startGame();
  else if (e.code === 'KeyM') sounds.muted = !sounds.muted;
});
window.addEventListener('keyup', (e) => {
  if (e.code === 'ArrowDown') turkey.duck(false);
});
canvas.addEventListener('pointerdown', () => { sounds.ensure(); onAction(); });

// Deterministic screenshot poses (?shot=title|play|kitchen|end).
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  applyShot(shot, { state, turkey, hazards, world, sounds });
}
window.__shotReady = true;

requestAnimationFrame(loop);
