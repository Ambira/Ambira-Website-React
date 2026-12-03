import Phaser from 'phaser';
import { generateCoreTextures } from '../utils/textures';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    generateCoreTextures(this);
    const { startAreaKey } = this.game.registry.get('gameSettings') || { startAreaKey: 'home' };
    this.scene.start('Hub', { enteringArea: startAreaKey, firstEntry: true });
  }
}
