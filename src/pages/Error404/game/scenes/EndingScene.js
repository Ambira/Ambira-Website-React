import Phaser from 'phaser';
import EventBus from '../EventBus';
import { sfx } from '../utils/audio';

export default class EndingScene extends Phaser.Scene {
  constructor() {
    super('Ending');
  }

  create() {
    this.cameras.main.setBackgroundColor('#050208');
    const { width, height } = this.scale;

    const portal = this.add.image(width / 2, height / 2 - 40, 'portal').setScale(2).setAlpha(0);
    this.tweens.add({ targets: portal, alpha: 1, scale: 3, duration: 1200, ease: 'Cubic.easeOut' });

    sfx.portal();
    this.cameras.main.flash(600, 200, 180, 255);

    for (let i = 0; i < 30; i++) {
      const spark = this.add.image(width / 2, height / 2, 'spark');
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const dist = Phaser.Math.Between(60, 260);
      this.tweens.add({
        targets: spark,
        x: width / 2 + Math.cos(angle) * dist,
        y: height / 2 - 40 + Math.sin(angle) * dist,
        alpha: 0,
        duration: Phaser.Math.Between(700, 1400),
        delay: i * 20,
        onComplete: () => spark.destroy(),
      });
    }

    this.time.delayedCall(1400, () => {
      EventBus.emit('game-complete');
    });
  }
}
