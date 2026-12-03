import Phaser from 'phaser';
import { sfx } from '../utils/audio';

const SPEED = 140;
const DASH_SPEED = 420;
const DASH_TIME = 160; // ms
const DASH_COOLDOWN = 600; // ms
const ATTACK_TIME = 180; // ms
const ATTACK_COOLDOWN = 320; // ms

export default class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.sprite = scene.physics.add.sprite(x, y, 'player');
    this.sprite.setCollideWorldBounds(true);
    this.sprite.body.setSize(16, 14).setOffset(2, 12);
    this.sprite.setDepth(10);

    this.hearts = 3;
    this.maxHearts = 3;
    this.invulnerableUntil = 0;

    this.isDashing = false;
    this.dashEndAt = 0;
    this.dashCooldownUntil = 0;

    this.isAttacking = false;
    this.attackEndAt = 0;
    this.attackCooldownUntil = 0;
    this.attackHitbox = scene.add.zone(x, y, 26, 26);
    scene.physics.add.existing(this.attackHitbox);
    this.attackHitbox.body.enable = false;

    this.facing = { x: 0, y: 1 };

    this.keys = scene.input.keyboard.addKeys({
      up: 'W',
      down: 'S',
      left: 'A',
      right: 'D',
      up2: Phaser.Input.Keyboard.KeyCodes.UP,
      down2: Phaser.Input.Keyboard.KeyCodes.DOWN,
      left2: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right2: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      attack: Phaser.Input.Keyboard.KeyCodes.SPACE,
      dash: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      interact: Phaser.Input.Keyboard.KeyCodes.E,
    });
  }

  get x() {
    return this.sprite.x;
  }
  get y() {
    return this.sprite.y;
  }

  takeDamage(amount = 1) {
    const now = this.scene.time.now;
    if (now < this.invulnerableUntil || this.isDashing) return;
    this.hearts = Math.max(0, this.hearts - amount);
    this.invulnerableUntil = now + 900;
    sfx.hit();
    this.scene.cameras.main.shake(150, 0.006);
    this.scene.events.emit('player-hearts', this.hearts);
    if (this.hearts <= 0) {
      this.scene.events.emit('player-defeated');
    }
  }

  update(time, delta) {
    const k = this.keys;
    const left = k.left.isDown || k.left2.isDown;
    const right = k.right.isDown || k.right2.isDown;
    const up = k.up.isDown || k.up2.isDown;
    const down = k.down.isDown || k.down2.isDown;

    let vx = (right ? 1 : 0) - (left ? 1 : 0);
    let vy = (down ? 1 : 0) - (up ? 1 : 0);

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      this.facing = { x: vx / len, y: vy / len };
    }

    // dash trigger
    if (
      Phaser.Input.Keyboard.JustDown(k.dash) &&
      !this.isDashing &&
      time > this.dashCooldownUntil
    ) {
      this.isDashing = true;
      this.dashEndAt = time + DASH_TIME;
      this.dashCooldownUntil = time + DASH_TIME + DASH_COOLDOWN;
      this.invulnerableUntil = time + DASH_TIME + 50;
      sfx.dash();
      this.scene.spawnDashTrail?.(this.sprite.x, this.sprite.y);
    }
    if (this.isDashing && time > this.dashEndAt) {
      this.isDashing = false;
    }

    const speed = this.isDashing ? DASH_SPEED : SPEED;
    let mvx = vx;
    let mvy = vy;
    if (this.isDashing) {
      mvx = this.facing.x;
      mvy = this.facing.y;
    }
    const mlen = Math.hypot(mvx, mvy) || 1;
    this.sprite.setVelocity((mvx / mlen) * speed * (mvx !== 0 || mvy !== 0 ? 1 : 0), (mvy / mlen) * speed * (mvx !== 0 || mvy !== 0 ? 1 : 0));

    // attack trigger
    if (Phaser.Input.Keyboard.JustDown(k.attack) && !this.isAttacking && time > this.attackCooldownUntil) {
      this.isAttacking = true;
      this.attackEndAt = time + ATTACK_TIME;
      this.attackCooldownUntil = time + ATTACK_TIME + ATTACK_COOLDOWN;
      sfx.sword();
      this.attackHitbox.body.enable = true;
      this.scene.spawnSlashFx?.(this.sprite.x + this.facing.x * 16, this.sprite.y + this.facing.y * 16, this.facing);
    }
    if (this.isAttacking) {
      this.attackHitbox.setPosition(
        this.sprite.x + this.facing.x * 18,
        this.sprite.y + this.facing.y * 18
      );
      if (time > this.attackEndAt) {
        this.isAttacking = false;
        this.attackHitbox.body.enable = false;
      }
    }

    // interact
    if (Phaser.Input.Keyboard.JustDown(k.interact)) {
      this.scene.events.emit('player-interact');
    }

    // flicker while invulnerable
    this.sprite.setAlpha(time < this.invulnerableUntil && !this.isDashing ? (Math.floor(time / 80) % 2 === 0 ? 0.4 : 1) : this.isDashing ? 0.6 : 1);
  }

  destroy() {
    this.sprite.destroy();
    this.attackHitbox.destroy();
  }
}
