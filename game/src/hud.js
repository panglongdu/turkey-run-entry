// Turkey Run — HUD, title screen and end screens (all drawn on the canvas).
import { GAME, stageAt } from './config.js';

export function drawHud(ctx, state) {
  const { score, distance, lives, corn } = state;
  const stage = stageAt(distance);
  // Top bar.
  ctx.fillStyle = 'rgba(20,14,8,0.55)';
  ctx.fillRect(0, 0, GAME.width, 64);
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 26px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${score}`, 24, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = '22px "Trebuchet MS", sans-serif';
  ctx.fillText(`DISTANCE ${Math.floor(distance)} m`, 300, 40);
  ctx.fillText(`CORN ${corn}`, 560, 40);
  // Lives as little turkey heads.
  for (let i = 0; i < lives; i++) {
    const x = 700 + i * 40;
    ctx.fillStyle = '#c94f2e';
    ctx.beginPath();
    ctx.arc(x, 32, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2a007';
    ctx.beginPath();
    ctx.moveTo(x + 10, 30);
    ctx.lineTo(x + 20, 33);
    ctx.lineTo(x + 10, 36);
    ctx.closePath();
    ctx.fill();
  }
  // Stage banner.
  ctx.fillStyle = '#ffb347';
  ctx.font = 'bold 22px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(stage.name, GAME.width - 24, 40);
  // Progress bar to freedom.
  const frac = Math.min(1, distance / GAME.escapeDistance);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillRect(24, 76, 300, 10);
  ctx.fillStyle = '#7fae4c';
  ctx.fillRect(24, 76, 300 * frac, 10);
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('FREEDOM →', 332, 86);
  // Farmer-close warning.
  if (state.farmerClose) {
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 28px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⚠ THE FARMER IS RIGHT BEHIND YOU — DASH! (SHIFT) ⚠', GAME.width / 2, 130);
  }
  ctx.textAlign = 'left';
}

export function drawTitle(ctx, t) {
  ctx.fillStyle = 'rgba(30,16,6,0.62)';
  ctx.fillRect(0, 0, GAME.width, GAME.height);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 84px "Trebuchet MS", sans-serif';
  ctx.fillText('TURKEY RUN', GAME.width / 2, 210);
  ctx.fillStyle = '#ffffff';
  ctx.font = '30px "Trebuchet MS", sans-serif';
  ctx.fillText('One turkey. One farmer. One Thanksgiving dinner to escape.', GAME.width / 2, 268);
  ctx.font = '24px "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#ffb347';
  ctx.fillText('SPACE / ↑ / CLICK — jump      ↓ — duck      SHIFT — dash', GAME.width / 2, 340);
  ctx.fillText('Grab corn for points. Dodge fences, hay, ovens and falling knives.', GAME.width / 2, 378);
  ctx.fillText('Run 3000 m through farmyard, barn and kitchen to reach freedom!', GAME.width / 2, 416);
  if (Math.floor(t / 30) % 2 === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 34px "Trebuchet MS", sans-serif';
    ctx.fillText('— PRESS SPACE OR CLICK TO START —', GAME.width / 2, 500);
  }
  ctx.font = '18px "Trebuchet MS", sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillText('An original game — no turkeys were harmed in the making of this escape.', GAME.width / 2, 560);
  ctx.textAlign = 'left';
}

export function drawEnd(ctx, state) {
  ctx.fillStyle = 'rgba(30,16,6,0.72)';
  ctx.fillRect(0, 0, GAME.width, GAME.height);
  ctx.textAlign = 'center';
  if (state.escaped) {
    ctx.fillStyle = '#7fae4c';
    ctx.font = 'bold 76px "Trebuchet MS", sans-serif';
    ctx.fillText('ESCAPED!', GAME.width / 2, 230);
    ctx.fillStyle = '#ffffff';
    ctx.font = '30px "Trebuchet MS", sans-serif';
    ctx.fillText('The turkey made it to the woods — Thanksgiving is cancelled!', GAME.width / 2, 292);
  } else {
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 76px "Trebuchet MS", sans-serif';
    ctx.fillText('CAUGHT!', GAME.width / 2, 230);
    ctx.fillStyle = '#ffffff';
    ctx.font = '30px "Trebuchet MS", sans-serif';
    ctx.fillText('The farmer got his dinner… this time.', GAME.width / 2, 292);
  }
  ctx.fillStyle = '#ffd23e';
  ctx.font = 'bold 34px "Trebuchet MS", sans-serif';
  ctx.fillText(`FINAL SCORE ${state.score}   •   DISTANCE ${Math.floor(state.distance)} m   •   CORN ${state.corn}`, GAME.width / 2, 380);
  ctx.fillStyle = '#ffffff';
  ctx.font = '28px "Trebuchet MS", sans-serif';
  ctx.fillText('PRESS R OR CLICK TO RUN AGAIN', GAME.width / 2, 460);
  ctx.textAlign = 'left';
}
