// Turkey Run — the turkey: drawing, physics, jump / duck / dash.
import { GAME, COLORS } from './config.js';

export class Turkey {
  constructor() {
    this.x = 240;
    this.y = GAME.groundY - 64;
    this.vy = 0;
    this.w = 56;
    this.h = 64;
    this.onGround = true;
    this.ducking = false;
    this.dashTimer = 0;
    this.runCycle = 0;
    this.invuln = 0;
    this.dead = false;
  }

  jump() {
    if (this.onGround && !this.dead) {
      this.vy = GAME.jumpVel;
      this.onGround = false;
      return true;
    }
    return false;
  }

  duck(on) {
    this.ducking = on && this.onGround;
  }

  dash() {
    if (this.dashTimer <= 0 && !this.dead) {
      this.dashTimer = GAME.dashTime;
      return true;
    }
    return false;
  }

  update(speed) {
    this.runCycle += speed * 0.06;
    if (this.dashTimer > 0) this.dashTimer--;
    if (this.invuln > 0) this.invuln--;
    this.vy += GAME.gravity;
    this.y += this.vy;
    const floor = GAME.groundY - this.height();
    if (this.y >= floor) {
      this.y = floor;
      this.vy = 0;
      this.onGround = true;
    }
  }

  height() {
    return this.ducking ? 40 : 64;
  }

  // Axis-aligned box used for collisions (slightly forgiving).
  box() {
    const h = this.height();
    return { x: this.x + 8, y: this.y + (64 - h), w: this.w - 16, h: h - 4 };
  }

  draw(ctx) {
    const bob = this.onGround ? Math.sin(this.runCycle * 2) * 2 : 0;
    const y = this.y + bob;
    const h = this.height();
    ctx.save();
    if (this.invuln > 0 && Math.floor(this.invuln / 4) % 2 === 0) ctx.globalAlpha = 0.45;
    // Tail feathers (fan of rounded wedges).
    ctx.fillStyle = COLORS.turkeyTail;
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.translate(this.x + 10, y + 22);
      ctx.rotate(i * 0.32);
      ctx.beginPath();
      ctx.ellipse(-16, 0, 20, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Body.
    ctx.fillStyle = COLORS.turkeyBody;
    ctx.beginPath();
    ctx.ellipse(this.x + 28, y + 34, 26, h * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wing.
    ctx.fillStyle = COLORS.turkeyWing;
    ctx.beginPath();
    ctx.ellipse(this.x + 26, y + 36, 16, 10, -0.4, 0, Math.PI * 2);
    ctx.fill();
    // Neck + head.
    ctx.fillStyle = COLORS.turkeyBody;
    ctx.fillRect(this.x + 44, y + 2, 10, 22);
    ctx.fillStyle = COLORS.turkeyHead;
    ctx.beginPath();
    ctx.arc(this.x + 49, y + 4, 10, 0, Math.PI * 2);
    ctx.fill();
    // Beak + wattle.
    ctx.fillStyle = COLORS.turkeyBeak;
    ctx.beginPath();
    ctx.moveTo(this.x + 58, y + 2);
    ctx.lineTo(this.x + 70, y + 6);
    ctx.lineTo(this.x + 58, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = COLORS.turkeyWattle;
    ctx.beginPath();
    ctx.ellipse(this.x + 56, y + 13, 4, 7, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // Eye.
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.arc(this.x + 51, y + 1, 2.4, 0, Math.PI * 2);
    ctx.fill();
    // Legs (two-step run cycle).
    ctx.strokeStyle = '#e07b1f';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    const legSwing = this.onGround ? Math.sin(this.runCycle * 2) * 10 : 6;
    ctx.beginPath();
    ctx.moveTo(this.x + 20, y + 58);
    ctx.lineTo(this.x + 20 + legSwing, y + 64);
    ctx.moveTo(this.x + 34, y + 58);
    ctx.lineTo(this.x + 34 - legSwing, y + 64);
    ctx.stroke();
    // Dash speed lines.
    if (this.dashTimer > 0) {
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const ly = y + 14 + i * 16;
        ctx.moveTo(this.x - 10, ly);
        ctx.lineTo(this.x - 34 - i * 8, ly);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}
