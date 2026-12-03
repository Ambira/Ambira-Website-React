import Phaser from 'phaser';
import Player from '../entities/Player';
import { spawnEnemy } from '../entities/enemies';
import { AREAS } from '../data/areas';
import EventBus from '../EventBus';
import { sfx } from '../utils/audio';
import { TILE_SIZE } from '../utils/textures';

const WORLD_W = 960;
const WORLD_H = 640;

export default class AreaScene extends Phaser.Scene {
  constructor() {
    super('Area');
  }

  init(data) {
    this.areaKey = data.areaKey;
    this.area = AREAS[this.areaKey];
    this.enemies = [];
    this.fragmentCollected = false;
  }

  create() {
    this.cameras.main.setBackgroundColor('#000000');
    this.buildRoom();
    this.buildProps();

    this.player = new Player(this, WORLD_W / 2, WORLD_H - 80);
    this.physics.add.collider(this.player.sprite, this.wallGroup);
    this.cameras.main.startFollow(this.player.sprite, true, 0.12, 0.12);
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);

    this.buildExitDoor();
    this.buildFragment();
    this.buildEnemies();

    this.fxGroup = this.add.group();

    this.physics.add.collider(
      this.player.attackHitbox,
      this.enemyGroup,
      this.onAttackHitEnemy,
      (hitbox, enemySprite) => enemySprite.getData('ref') && !enemySprite.getData('ref').untouchable,
      this
    );
    this.physics.add.overlap(this.player.sprite, this.enemyGroup, this.onPlayerTouchEnemy, null, this);

    this.events.on('player-interact', this.tryInteractExit, this);
    this.events.on('player-defeated', this.handleDefeat, this);
    this.events.on('player-hearts', (h) => EventBus.emit('hearts', h));

    EventBus.emit('area-title', this.area.title);
    EventBus.emit('objective', this.fragmentCollected ? 'Return to the portal.' : this.area.objective);
    EventBus.emit('hearts', this.player.hearts);
    EventBus.emit('fragments', this.getFragments());
  }

  getFragments() {
    return this.game.registry.get('fragments') || { home: false, blog: false, projects: false };
  }

  buildRoom() {
    this.wallGroup = this.physics.add.staticGroup();
    for (let x = 0; x < WORLD_W; x += TILE_SIZE) {
      for (let y = 0; y < WORLD_H; y += TILE_SIZE) {
        const isEdge = x === 0 || y === 0 || x >= WORLD_W - TILE_SIZE || y >= WORLD_H - TILE_SIZE;
        this.add.image(x + TILE_SIZE / 2, y + TILE_SIZE / 2, isEdge ? this.area.wallTex : this.area.floorTex).setDepth(0);
        if (isEdge) {
          this.wallGroup.create(x + TILE_SIZE / 2, y + TILE_SIZE / 2, this.area.wallTex).setVisible(false).refreshBody();
        }
      }
    }
  }

  buildProps() {
    const rand = (min, max) => Phaser.Math.Between(min, max);
    this.area.props.forEach((propKey, i) => {
      const x = rand(80, WORLD_W - 80);
      const y = rand(120, WORLD_H - 160);
      const img = this.add.image(x, y, propKey).setDepth(2);
      // small ambient bob for floating props
      if (propKey === 'floatingpaper') {
        this.tweens.add({ targets: img, y: y - 10, duration: 1500 + i * 100, yoyo: true, repeat: -1 });
      }
    });
  }

  buildExitDoor() {
    this.exitDoor = { x: WORLD_W / 2, y: WORLD_H - 40 };
    this.add.image(this.exitDoor.x, this.exitDoor.y, 'portal').setDepth(3).setTint(0x8866cc);
    this.add
      .text(this.exitDoor.x, this.exitDoor.y + 40, 'Exit to Lost Website (E)', {
        fontFamily: 'monospace',
        fontSize: '11px',
        color: '#cbb8ff',
      })
      .setOrigin(0.5)
      .setDepth(3);
  }

  buildFragment() {
    this.fragmentSprite = this.add
      .image(WORLD_W / 2, 100, `fragment-${this.area.fragmentId}`)
      .setDepth(4);
    this.physics.add.existing(this.fragmentSprite);
    this.fragmentSprite.body.setImmovable(true);
    this.tweens.add({ targets: this.fragmentSprite, y: 90, duration: 1000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    this.physics.add.overlap(this.player.sprite, this.fragmentSprite, this.collectFragment, null, this);

    if (this.getFragments()[this.area.fragmentId]) {
      // already collected on a previous visit - shouldn't normally happen
      // since Hub blocks re-entry, but guard anyway
      this.fragmentSprite.setVisible(false);
      this.fragmentSprite.body.enable = false;
      this.fragmentCollected = true;
    }
  }

  collectFragment() {
    if (this.fragmentCollected) return;
    this.fragmentCollected = true;
    this.fragmentSprite.setVisible(false);
    this.fragmentSprite.body.enable = false;
    sfx.pickup();
    const fragments = { ...this.getFragments(), [this.area.fragmentId]: true };
    this.game.registry.set('fragments', fragments);
    EventBus.emit('fragments', fragments);
    EventBus.emit('toast', `${this.area.fragmentLabel} fragment recovered!`);
    EventBus.emit('objective', 'Return to the portal and press E to leave.');
  }

  buildEnemies() {
    this.enemyGroup = this.physics.add.group();
    const bounds = { x: 60, y: 60, width: WORLD_W - 120, height: WORLD_H - 120 };
    this.area.enemies.forEach(({ type, count }) => {
      for (let i = 0; i < count; i++) {
        const x = Phaser.Math.Between(bounds.x, bounds.x + bounds.width);
        const y = Phaser.Math.Between(bounds.y, bounds.y + bounds.height);
        const enemy = spawnEnemy(this, type, x, y, bounds);
        if (!enemy) continue;
        enemy.sprite.setData('ref', enemy);
        this.enemyGroup.add(enemy.sprite);
        this.enemies.push(enemy);
      }
    });
  }

  onAttackHitEnemy(hitbox, enemySprite) {
    const enemy = enemySprite.getData('ref');
    if (!enemy || !enemy.alive || enemy.untouchable) return;
    enemy.damage();
    sfx.hit();
    this.spawnHitFx(enemySprite.x, enemySprite.y);
  }

  onPlayerTouchEnemy(playerSprite, enemySprite) {
    const enemy = enemySprite.getData('ref');
    if (!enemy || !enemy.alive) return;
    this.player.takeDamage(1);
  }

  spawnHitFx(x, y) {
    for (let i = 0; i < 6; i++) {
      const s = this.add.image(x, y, 'spark');
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      this.tweens.add({
        targets: s,
        x: x + Math.cos(angle) * 20,
        y: y + Math.sin(angle) * 20,
        alpha: 0,
        duration: 300,
        onComplete: () => s.destroy(),
      });
    }
  }

  spawnSlashFx(x, y) {
    const slash = this.add.image(x, y, 'slash').setDepth(11);
    this.tweens.add({ targets: slash, alpha: 0, scale: 1.3, duration: 150, onComplete: () => slash.destroy() });
  }

  spawnDashTrail(x, y) {
    const ghost = this.add.image(x, y, 'player').setAlpha(0.3).setDepth(9);
    this.tweens.add({ targets: ghost, alpha: 0, duration: 200, onComplete: () => ghost.destroy() });
  }

  tryInteractExit() {
    const p = this.player;
    if (Phaser.Math.Distance.Between(p.x, p.y, this.exitDoor.x, this.exitDoor.y) < 55) {
      sfx.portal();
      this.scene.start('Hub');
    }
  }

  handleDefeat() {
    this.player.hearts = this.player.maxHearts;
    EventBus.emit('hearts', this.player.hearts);
    this.player.sprite.setPosition(WORLD_W / 2, WORLD_H - 80);
    EventBus.emit('toast', 'The area glitches and resets your health.');
  }

  update(time, delta) {
    this.player.update(time, delta);
    this.enemies.forEach((e) => e.update(time, this.player));
  }
}
