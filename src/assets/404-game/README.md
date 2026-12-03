# src/assets/404-game

This folder is reserved for real hand-drawn assets, per the project spec
("Keep all game assets inside src/assets/404-game").

Right now the game needs **zero files here** — all sprites are generated at
runtime with `Phaser.Graphics` (see `src/pages/Error404/game/utils/textures.js`)
and all sound effects are synthesized with the Web Audio API (see
`src/pages/Error404/game/utils/audio.js`). This keeps the game fully
functional immediately, with no missing-asset errors.

## Swapping in real art later

1. Drop image files into `sprites/` (e.g. `player.png`, `skeleton.png`).
2. In `src/pages/Error404/game/scenes/BootScene.js`, replace the matching
   `generateCoreTextures` call for that texture key with:
   ```js
   this.load.image('player', playerPngUrl); // import playerPngUrl from '../../../assets/404-game/sprites/player.png'
   ```
   Keep the same texture key (e.g. `'player'`, `'skeleton'`, `'fragment-home'`)
   so nothing else in the codebase needs to change.

## Swapping in real audio later

1. Drop audio files into `audio/` (e.g. `sword.mp3`, `dungeon-ambience.mp3`).
2. In `BootScene.js`, load them with `this.load.audio('sword', swordMp3Url)`.
3. In `src/pages/Error404/game/utils/audio.js`, replace the relevant
   synthesized `tone(...)` call with `scene.sound.play('sword')`, passing the
   active scene in where needed.

Suggested royalty-free sources: freesound.org, opengameart.org, kenney.nl —
check each asset's specific license before shipping.
