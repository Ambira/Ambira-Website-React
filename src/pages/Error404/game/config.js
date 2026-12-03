import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import HubScene from './scenes/HubScene';
import AreaScene from './scenes/AreaScene';
import EndingScene from './scenes/EndingScene';

export function createGameConfig(parentId) {
  return {
    type: Phaser.AUTO,
    parent: parentId,
    width: 480,
    height: 320,
    zoom: 2,
    pixelArt: true,
    backgroundColor: '#0a0714',
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
        debug: false,
      },
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: [BootScene, HubScene, AreaScene, EndingScene],
  };
}
