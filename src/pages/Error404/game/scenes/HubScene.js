import Phaser from 'phaser';
import Player from '../entities/Player';
import { AREAS, AREA_ORDER } from '../data/areas';
import EventBus from '../EventBus';
import { sfx } from '../utils/audio';
import { TILE_SIZE } from '../utils/textures';

const WORLD_W = 800;
const WORLD_H = 600;

export default class HubScene extends Phaser.Scene {
  constructor() {
    super('Hub');
  }

  init(data) {
    this.enteringArea = data?.enteringArea || null;
    this.firstEntry = !!data?.firstEntry;
  }

  create() {
    this.cameras.main.setBackgroundColor('#0a0714');
    this.buildRoom();

    this.player = new Player(this, WORLD_W / 2, WORLD_H / 2 + 120);
    this.physics.add.collider(this.player.sprite, this.wallGroup);
    this.cameras.main.startFollow(this.player.sprite, true, 0.1, 0.1);
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.physics.world.setBounds(0, 0, WORLD_W, WORLD_H);

    this.buildDoors();

    this.events.on('player-interact', this.tryEnterDoor, this);
    this.events.on('player-defeated', this.handleDefeat, this);

    this.objectiveText = this.computeObjective();
    EventBus.emit('objective', this.objectiveText);
    EventBus.emit('hearts', this.player.hearts);
    EventBus.emit('fragments', this.getFragments());
    EventBus.emit('area-title', 'The Lost Website');

    sfx.startAmbience();

    if (this.firstEntry && this.enteringArea) {
      this.time.delayedCall(300, () => {
        this.enterArea(this.enteringArea);
      });
    }
  }

  getFragments() {
    return this.game.registry.get('fragments') || { home: false, blog: false, projects: false };
  }

  computeObjective() {
    const frags = this.getFragments();
    const remaining = AREA_ORDER.filter((k) => !frags[AREAS[k].fragmentId]);
    if (remaining.length === 0) return 'All fragments recovered. Enter the Core Portal to restore the site.';
    return `Recover the ${AREAS[remaining[0]].fragmentLabel} fragment. Walk to a portal and press E.`;
  }

  buildRoom() {
    this.wallGroup = this.physics.add.staticGroup();
    for (let x = 0; x < WORLD_W; x += TILE_SIZE) {
      for (let y = 0; y < WORLD_H; y += TILE_SIZE) {
        const isEdge = x === 0 || y === 0 || x >= WORLD_W - TILE_SIZE || y >= WORLD_H - TILE_SIZE;
        this.add.image(x + TILE_SIZE / 2, y + TILE_SIZE / 2, isEdge ? 'wall-hub' : 'floor-hub').setDepth(0);
        if (isEdge) {
          this.wallGroup.create(x + TILE_SIZE / 2, y + TILE_SIZE / 2, 'wall-hub').setVisible(false).refreshBody();
        }
      }
    }
    this.add
      .text(WORLD_W / 2, 40, 'THE LOST WEBSITE', {
        fontFamily: 'monospace',
        fontSize: '20px',
        color: '#b583f0',
      })
      .setOrigin(0.5)
      .setDepth(5);
  }

  buildDoors() {
    this.doors = [];
    const positions = {
      home: { x: WORLD_W / 2 - 220, y: WORLD_H / 2 - 60 },
      library: { x: WORLD_W / 2, y: WORLD_H / 2 - 140 },
      workshop: { x: WORLD_W / 2 + 220, y: WORLD_H / 2 - 60 },
    };

    AREA_ORDER.forEach((key) => {
      const area = AREAS[key];
      const pos = positions[key];
      const collected = this.getFragments()[area.fragmentId];
      const portal = this.add.image(pos.x, pos.y, 'portal').setDepth(3);
      portal.setTint(collected ? 0x666666 : 0xffffff);
      this.tweens.add({ targets: portal, alpha: { from: 0.7, to: 1 }, duration: 900, yoyo: true, repeat: -1 });
      const label = this.add
        .text(pos.x, pos.y + 40, `${area.title}${collected ? '\n(cleared)' : ''}`, {
          fontFamily: 'monospace',
          fontSize: '12px',
          color: collected ? '#888' : '#e8d9ff',
          align: 'center',
        })
        .setOrigin(0.5)
        .setDepth(3);
      this.doors.push({ key, x: pos.x, y: pos.y, portal, label });
    });

    // core portal - only meaningfully active once all fragments collected
    const core = this.add.image(WORLD_W / 2, WORLD_H / 2 + 30, 'portal').setScale(1.4).setDepth(3);
    core.setTint(this.allFragmentsCollected() ? 0xd9baff : 0x332244);
    this.coreDoor = { key: 'core', x: WORLD_W / 2, y: WORLD_H / 2 + 30, portal: core };
  }

  allFragmentsCollected() {
    const f = this.getFragments();
    return AREA_ORDER.every((k) => f[AREAS[k].fragmentId]);
  }

  tryEnterDoor() {
    const p = this.player;
    const near = (obj) => Phaser.Math.Distance.Between(p.x, p.y, obj.x, obj.y) < 50;

    if (near(this.coreDoor) && this.allFragmentsCollected()) {
      sfx.portal();
      this.scene.start('Ending');
      return;
    }
    const door = this.doors.find((d) => near(d));
    if (door) {
      if (this.getFragments()[AREAS[door.key].fragmentId]) {
        EventBus.emit('toast', `${AREAS[door.key].title} already cleared.`);
        return;
      }
      this.enterArea(door.key);
    }
  }

  enterArea(key) {
    sfx.portal();
    this.scene.start('Area', { areaKey: key });
  }

  handleDefeat() {
    this.player.hearts = this.player.maxHearts;
    EventBus.emit('hearts', this.player.hearts);
    this.player.sprite.setPosition(WORLD_W / 2, WORLD_H / 2 + 120);
    EventBus.emit('toast', 'You stumbled, but the Lost Website spares you... for now.');
  }

  update(time, delta) {
    this.player.update(time, delta);
  }
}
