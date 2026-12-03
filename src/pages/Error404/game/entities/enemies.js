import Phaser from 'phaser';

class BaseEnemy {
  constructor(scene, x, y, texture) {
    this.scene = scene;
    this.sprite = scene.physics.add.sprite(x, y, texture);
    this.sprite.setDepth(9);
    this.alive = true;
  }

  damage() {
    this.alive = false;
    this.sprite.destroy();
  }

  destroy() {
    this.sprite?.destroy();
  }
}

// Slow wandering melee enemy that can be attacked
export class Skeleton extends BaseEnemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'skeleton');
    this.sprite.body.setSize(14, 20).setOffset(3, 4);
    this.dir = new Phaser.Math.Vector2(Phaser.Math.RND.pick([-1, 1]), 0);
    this.turnAt = 0;
    this.speed = 35;
  }

  update(time, player) {
    if (!this.alive) return;
    if (time > this.turnAt) {
      this.dir.set(Phaser.Math.RND.realInRange(-1, 1), Phaser.Math.RND.realInRange(-1, 1)).normalize();
      this.turnAt = time + Phaser.Math.Between(1500, 3000);
    }
    this.sprite.setVelocity(this.dir.x * this.speed, this.dir.y * this.speed);

    const dist = Phaser.Math.Distance.Between(this.sprite.x, this.sprite.y, player.x, player.y);
    if (dist < 90) {
      const angle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, player.x, player.y);
      this.sprite.setVelocity(Math.cos(angle) * (this.speed + 20), Math.sin(angle) * (this.speed + 20));
    }
  }
}

// Cannot be attacked, drifts through walls
export class Ghost extends BaseEnemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'ghost');
    this.sprite.body.setSize(16, 16).setOffset(3, 4);
    this.untouchable = true; // ignored by attack hitbox in AreaScene
    this.t = Math.random() * 1000;
    this.origin = { x, y };
  }

  update(time) {
    if (!this.alive) return;
    this.t += 0.02;
    this.sprite.x = this.origin.x + Math.sin(this.t) * 60;
    this.sprite.y = this.origin.y + Math.cos(this.t * 0.6) * 40;
    this.sprite.setAlpha(0.55 + Math.sin(this.t * 2) * 0.15);
  }
}

// Teleports periodically, has a pixel corruption vfx
export class GlitchCreature extends BaseEnemy {
  constructor(scene, x, y, bounds) {
    super(scene, x, y, 'glitch');
    this.sprite.body.setSize(16, 16);
    this.bounds = bounds;
    this.nextTeleport = 0;
  }

  update(time) {
    if (!this.alive) return;
    if (time > this.nextTeleport) {
      this.nextTeleport = time + Phaser.Math.Between(1200, 2600);
      const b = this.bounds;
      this.sprite.setPosition(
        Phaser.Math.Between(b.x + 20, b.x + b.width - 20),
        Phaser.Math.Between(b.y + 20, b.y + b.height - 20)
      );
      this.sprite.setAlpha(0);
      this.scene.tweens.add({ targets: this.sprite, alpha: 1, duration: 150 });
      this.sprite.setTint(Phaser.Display.Color.RandomRGB().color);
      this.scene.time.delayedCall(100, () => this.sprite.clearTint());
    }
  }
}

// Animated floating hazard that acts like spikes (touch damage, not killable)
export class BrokenLink extends BaseEnemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'brokenlink');
    this.sprite.body.setSize(36, 10);
    this.sprite.body.setImmovable(true);
    this.untouchable = true;
    this.hazard = true;
    this.t = Math.random() * 1000;
    this.baseY = y;
    scene.tweens.add({
      targets: this.sprite,
      y: y - 10,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  update() {
    // visual glitch flicker
    if (Math.random() < 0.02) this.sprite.setAlpha(0.3);
    else this.sprite.setAlpha(1);
  }
}

export function spawnEnemy(scene, type, x, y, bounds) {
  switch (type) {
    case 'skeleton':
      return new Skeleton(scene, x, y);
    case 'ghost':
      return new Ghost(scene, x, y);
    case 'glitch':
      return new GlitchCreature(scene, x, y, bounds);
    case 'brokenlink':
      return new BrokenLink(scene, x, y);
    default:
      return null;
  }
}
