import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { createGameConfig } from './config';

const CONTAINER_ID = 'error404-phaser-parent';

export default function PhaserGame({ startAreaKey }) {
  const gameRef = useRef(null);

  useEffect(() => {
    if (gameRef.current) return undefined;

    const game = new Phaser.Game(createGameConfig(CONTAINER_ID));
    game.registry.set('gameSettings', { startAreaKey });
    game.registry.set('fragments', { home: false, blog: false, projects: false });
    gameRef.current = game;

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div id={CONTAINER_ID} className="error404-phaser-parent" />;
}
