// Turkey Run — the farmyard, barn and kitchen: parallax scenery and ground.
import { GAME, STAGES, stageAt } from './config.js';

// Deterministic pseudo-random from an index (stable scenery, no Math.random in draw).
function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export class World {
  constructor() {
    this.scroll = 0;
  }

  draw(ctx, distance, t) {
    const stage = stageAt(distance);
    const w = GAME.width;
    const h = GAME.height;
    const sky = ctx.createLinearGradient(0, 0, 0, GAME.groundY);
    sky.addColorStop(0, stage.sky[0]);
    sky.addColorStop(1, stage.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, GAME.groundY);

    // Sun.
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.arc(1080, 110, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,243,196,0.35)';
    ctx.beginPath();
    ctx.arc(1080, 110, 66, 0, Math.PI * 2);
    ctx.fill();

    this.drawHills(ctx, distance, stage);
    this.drawBuildings(ctx, distance, stage);
    this.drawGround(ctx, stage, t);
  }

  drawHills(ctx, distance, stage) {
    // Two parallax hill layers.
    for (let layer = 0; layer < 2; layer++) {
      const speed = layer === 0 ? 0.15 : 0.35;
      const base = GAME.groundY - 40 - layer * 30;
      ctx.fillStyle = layer === 0 ? 'rgba(90,110,60,0.45)' : 'rgba(70,90,50,0.6)';
      ctx.beginPath();
      ctx.moveTo(0, GAME.groundY);
      for (let x = 0; x <= GAME.width; x += 40) {
        const n = Math.floor((x + distance * speed) / 160);
        const peak = 60 + hash(n) * 90;
        ctx.lineTo(x, base - peak * (layer === 0 ? 0.6 : 1));
      }
      ctx.lineTo(GAME.width, GAME.groundY);
      ctx.closePath();
      ctx.fill();
    }
  }

  drawBuildings(ctx, distance, stage) {
    const idx = stageAt(distance) === STAGES[0] ? 0 : stageAt(distance) === STAGES[1] ? 1 : 2;
    // Farmhouse / barn / kitchen window silhouettes drifting past.
    const spacing = 520;
    const offset = -(distance * 0.6 % spacing);
    for (let i = -1; i < 4; i++) {
      const x = offset + i * spacing + 60;
      const y = GAME.groundY - 150;
      if (idx === 0) {
        // Farmhouse with a red barn roof.
        ctx.fillStyle = '#f5e6c8';
        ctx.fillRect(x, y + 40, 130, 110);
        ctx.fillStyle = '#b03020';
        ctx.beginPath();
        ctx.moveTo(x - 8, y + 44);
        ctx.lineTo(x + 65, y - 6);
        ctx.lineTo(x + 138, y + 44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3a2a1a';
        ctx.fillRect(x + 52, y + 96, 26, 54);
      } else if (idx === 1) {
        // Big barn with crossed doors.
        ctx.fillStyle = '#a03a24';
        ctx.fillRect(x, y + 10, 150, 140);
        ctx.fillStyle = '#7a2a18';
        ctx.beginPath();
        ctx.moveTo(x - 6, y + 14);
        ctx.lineTo(x + 75, y - 26);
        ctx.lineTo(x + 156, y + 14);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#f5e6c8';
        ctx.lineWidth = 5;
        ctx.strokeRect(x + 50, y + 70, 50, 80);
        ctx.beginPath();
        ctx.moveTo(x + 50, y + 70);
        ctx.lineTo(x + 100, y + 150);
        ctx.moveTo(x + 100, y + 70);
        ctx.lineTo(x + 50, y + 150);
        ctx.stroke();
      } else {
        // Kitchen block: oven windows glowing.
        ctx.fillStyle = '#5a4a3a';
        ctx.fillRect(x, y + 30, 160, 120);
        for (let k = 0; k < 3; k++) {
          ctx.fillStyle = '#ffb347';
          ctx.fillRect(x + 16 + k * 50, y + 56, 34, 44);
          ctx.fillStyle = '#3a2a1a';
          ctx.fillRect(x + 16 + k * 50, y + 56, 34, 8);
        }
      }
    }
  }

  drawGround(ctx, stage, t) {
    const w = GAME.width;
    ctx.fillStyle = stage.ground;
    ctx.fillRect(0, GAME.groundY, w, GAME.height - GAME.groundY);
    // Grass strip.
    ctx.fillStyle = stage.grass;
    ctx.fillRect(0, GAME.groundY, w, 14);
    // Picket fence posts scrolling past.
    ctx.fillStyle = '#e8dcc0';
    const spacing = 90;
    const offset = -(this.scroll % spacing);
    for (let x = offset; x < w; x += spacing) {
      ctx.fillRect(x, GAME.groundY - 26, 8, 26);
    }
    ctx.fillRect(0, GAME.groundY - 14, w, 5);
    // Scattered autumn leaves.
    ctx.fillStyle = 'rgba(200,90,30,0.7)';
    for (let i = 0; i < 12; i++) {
      const lx = (hash(i * 7) * w + t * 0.4) % w;
      const ly = GAME.groundY + 30 + hash(i) * 70;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 7, 4, hash(i + 3), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
