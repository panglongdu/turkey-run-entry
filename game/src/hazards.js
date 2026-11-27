// Turkey Run — hazards: the chasing farmer, falling carving knives,
// hot ovens, spinning cleavers, and the corn that scores.
import { GAME, COLORS, stageAt } from './config.js';

function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export class Hazards {
  constructor() {
    this.items = []; // {kind, x, y, w, h, vy, vx, passed, seed}
    this.nextSpawn = 500;
    this.farmerX = -140; // the farmer runs in from behind
    this.farmerSpeed = 0;
    this.alarm = 0;
    this.lastKnifeBucket = -1;
  }

  reset() {
    this.items = [];
    this.nextSpawn = 500;
    this.farmerX = -140;
    this.alarm = 0;
  }

  update(distance, speed, turkey, dt) {
    const stage = stageAt(distance);
    // Spawn obstacles ahead of the screen.
    this.nextSpawn -= speed;
    if (this.nextSpawn <= 0) {
      this.spawn(distance, stage);
      this.nextSpawn = stage.spawnGap + hash(distance) * 120;
    }
    // Knives rain from the sky more often as stages progress — at most one
    // per distance bucket, so a lucky hash cannot machine-gun the turkey.
    const bucket = Math.floor(distance / 60);
    if (bucket !== this.lastKnifeBucket) {
      this.lastKnifeBucket = bucket;
      if (hash(bucket) < stage.knifeRate * 3) {
        this.items.push({
          kind: 'knife', x: 700 + hash(distance) * 500, y: -60, w: 18, h: 70,
          vy: 9 + distance / 400, vx: 0, passed: false, seed: distance,
        });
      }
    }
    for (const it of this.items) {
      it.x -= speed * (it.kind === 'knife' ? 0.4 : 1);
      if (it.kind === 'knife') it.y += it.vy;
      if (it.kind === 'cleaver') it.spin = (it.spin || 0) + 0.25;
    }
    this.items = this.items.filter((it) => it.x > -120 && it.y < GAME.height + 40);
    // The farmer gains when the turkey is slow, falls back when it dashes.
    const target = turkey.dashTimer > 0 ? -140 : -60;
    this.farmerX += (target - this.farmerX) * 0.02;
    if (this.alarm > 0) this.alarm--;
  }

  spawn(distance, stage) {
    const r = hash(distance * 0.37);
    const x = GAME.width + 80;
    if (r < 0.28) {
      this.items.push({ kind: 'fence', x, y: GAME.groundY - 46, w: 26, h: 46, vy: 0, vx: 0, passed: false, seed: distance });
    } else if (r < 0.5) {
      this.items.push({ kind: 'hay', x, y: GAME.groundY - 52, w: 64, h: 52, vy: 0, vx: 0, passed: false, seed: distance });
    } else if (r < 0.68) {
      this.items.push({ kind: 'oven', x, y: GAME.groundY - 84, w: 70, h: 84, vy: 0, vx: 0, passed: false, seed: distance });
    } else if (r < 0.84) {
      this.items.push({ kind: 'cleaver', x, y: GAME.groundY - 130, w: 46, h: 46, vy: 0, vx: 0, passed: false, seed: distance, spin: 0 });
    } else {
      // A row of corn to grab.
      for (let i = 0; i < 4; i++) {
        this.items.push({ kind: 'corn', x: x + i * 44, y: GAME.groundY - 90 - (i % 2) * 34, w: 26, h: 26, vy: 0, vx: 0, passed: false, seed: distance + i });
      }
    }
  }

  // Returns 'hit' | 'corn' | null for the turkey's box this frame.
  collide(box) {
    for (const it of this.items) {
      const overlap = box.x < it.x + it.w && box.x + box.w > it.x &&
        box.y < it.y + it.h && box.y + box.h > it.y;
      if (!overlap) continue;
      if (it.kind === 'corn') {
        it.x = -9999;
        return 'corn';
      }
      return 'hit';
    }
    return null;
  }

  farmerClose(turkey) {
    return turkey.x - this.farmerX < 210;
  }

  draw(ctx, t) {
    for (const it of this.items) {
      if (it.kind === 'fence') {
        ctx.fillStyle = '#e8dcc0';
        ctx.fillRect(it.x, it.y, 8, it.h);
        ctx.fillRect(it.x + 18, it.y, 8, it.h);
        ctx.fillRect(it.x - 4, it.y + 8, 34, 6);
        ctx.fillRect(it.x - 4, it.y + 28, 34, 6);
      } else if (it.kind === 'hay') {
        ctx.fillStyle = '#d9a441';
        ctx.beginPath();
        ctx.arc(it.x + 32, it.y + 26, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#a87a22';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(it.x + 32, it.y + 26, 18, 0, Math.PI * 2);
        ctx.stroke();
      } else if (it.kind === 'oven') {
        ctx.fillStyle = COLORS.ovenBody;
        ctx.fillRect(it.x, it.y, it.w, it.h);
        ctx.fillStyle = COLORS.ovenGlow;
        ctx.fillRect(it.x + 10, it.y + 14, it.w - 20, 30);
        ctx.fillStyle = '#2a2a30';
        ctx.fillRect(it.x + 10, it.y + 52, it.w - 20, 22);
        // Heat shimmer.
        ctx.fillStyle = 'rgba(255,122,26,0.25)';
        const flick = Math.sin(t * 0.3) * 6;
        ctx.beginPath();
        ctx.ellipse(it.x + it.w / 2, it.y - 6 + flick, 26, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (it.kind === 'cleaver') {
        ctx.save();
        ctx.translate(it.x + 23, it.y + 23);
        ctx.rotate(it.spin || 0);
        ctx.fillStyle = COLORS.knifeBlade;
        ctx.fillRect(-20, -8, 40, 16);
        ctx.fillStyle = COLORS.knifeHandle;
        ctx.fillRect(14, -6, 14, 12);
        ctx.restore();
      } else if (it.kind === 'knife') {
        ctx.save();
        ctx.translate(it.x + 9, it.y + 35);
        ctx.rotate(0.35);
        ctx.fillStyle = COLORS.knifeBlade;
        ctx.beginPath();
        ctx.moveTo(-6, -34);
        ctx.lineTo(6, -34);
        ctx.lineTo(0, 10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = COLORS.knifeHandle;
        ctx.fillRect(-5, -46, 10, 14);
        ctx.restore();
      } else if (it.kind === 'corn') {
        ctx.fillStyle = COLORS.corn;
        ctx.beginPath();
        ctx.ellipse(it.x + 13, it.y + 13, 9, 13, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#c79a12';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(it.x + 8, it.y + 6);
        ctx.lineTo(it.x + 18, it.y + 20);
        ctx.moveTo(it.x + 18, it.y + 6);
        ctx.lineTo(it.x + 8, it.y + 20);
        ctx.stroke();
      }
    }
    this.drawFarmer(ctx, t);
  }

  drawFarmer(ctx, t) {
    const x = this.farmerX;
    const y = GAME.groundY - 96;
    const bob = Math.sin(t * 0.5) * 3;
    ctx.save();
    // Body: overalls + shirt.
    ctx.fillStyle = COLORS.farmerShirt;
    ctx.fillRect(x + 8, y + 34, 34, 30);
    ctx.fillStyle = COLORS.farmerOveralls;
    ctx.fillRect(x + 8, y + 58, 34, 34);
    // Head + straw hat.
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(x + 25, y + 20, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.farmerHat;
    ctx.beginPath();
    ctx.ellipse(x + 25, y + 10, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + 14, y - 4, 22, 14);
    // Angry eyes + moustache.
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(x + 28, y + 16, 4, 3);
    ctx.fillRect(x + 38, y + 16, 4, 3);
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(x + 28, y + 26, 16, 4);
    // Running legs.
    ctx.strokeStyle = '#2e3a4a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const swing = Math.sin(t * 0.5) * 12;
    ctx.beginPath();
    ctx.moveTo(x + 16, y + 90);
    ctx.lineTo(x + 16 + swing, y + 96);
    ctx.moveTo(x + 34, y + 90);
    ctx.lineTo(x + 34 - swing, y + 96);
    ctx.stroke();
    // Pitchfork held high.
    ctx.strokeStyle = '#7a5a2a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 44, y + 60);
    ctx.lineTo(x + 58, y + 6);
    ctx.stroke();
    ctx.strokeStyle = '#c8ccd4';
    ctx.beginPath();
    ctx.moveTo(x + 54, y + 14);
    ctx.lineTo(x + 62, y - 2);
    ctx.moveTo(x + 58, y + 12);
    ctx.lineTo(x + 66, y - 4);
    ctx.stroke();
    ctx.restore();
  }
}
