// All visuals are generated at runtime with Phaser.Graphics and baked into
// textures. This means the game works with zero external image files.
//
// To swap in real hand-drawn pixel art later: drop files into
// src/assets/404-game/sprites/ and replace the relevant generate* call
// below with `scene.load.image(key, importedUrl)` in BootScene, keeping the
// same texture keys so nothing else needs to change.

const TILE = 32;

function tileTexture(scene, key, baseColor, lineColor) {
  if (scene.textures.exists(key)) return;
  const g = scene.add.graphics();
  g.fillStyle(baseColor, 1);
  g.fillRect(0, 0, TILE, TILE);
  g.lineStyle(1, lineColor, 0.5);
  g.strokeRect(0, 0, TILE, TILE);
  // a few noise pixels for texture
  for (let i = 0; i < 6; i++) {
    g.fillStyle(lineColor, 0.15);
    g.fillRect(Math.random() * TILE, Math.random() * TILE, 2, 2);
  }
  g.generateTexture(key, TILE, TILE);
  g.destroy();
}

function propTexture(scene, key, w, h, draw) {
  if (scene.textures.exists(key)) return;
  const g = scene.add.graphics();
  draw(g);
  g.generateTexture(key, w, h);
  g.destroy();
}

export function generateCoreTextures(scene) {
  // ---- floor / wall tiles per area theme ----
  tileTexture(scene, 'floor-home', 0x241a3d, 0x3d2a63);
  tileTexture(scene, 'wall-home', 0x120c22, 0x6f4fc7);

  tileTexture(scene, 'floor-library', 0x1c2436, 0x2b3b57);
  tileTexture(scene, 'wall-library', 0x0d1220, 0x4d7fb0);

  tileTexture(scene, 'floor-workshop', 0x241c14, 0x4a3a20);
  tileTexture(scene, 'wall-workshop', 0x140f0a, 0x8a6a2a);

  tileTexture(scene, 'floor-hub', 0x160f22, 0x2a1c40);
  tileTexture(scene, 'wall-hub', 0x0a0712, 0x5a3fae);

  // ---- player ----
  propTexture(scene, 'player', 20, 28, (g) => {
    g.fillStyle(0x2a2a2a, 1);
    g.fillRect(4, 18, 12, 10); // legs
    g.fillStyle(0x6f4fc7, 1);
    g.fillRect(2, 6, 16, 14); // tunic
    g.fillStyle(0xe8c99b, 1);
    g.fillRect(5, 0, 10, 8); // head
    g.fillStyle(0x3a2a1a, 1);
    g.fillRect(4, 0, 12, 3); // hair
    g.fillStyle(0x9be15d, 1);
    g.fillRect(14, 8, 5, 10); // sword arm glow
  });

  // ---- attack slash ----
  propTexture(scene, 'slash', 28, 28, (g) => {
    g.lineStyle(4, 0xdfffb0, 0.9);
    g.beginPath();
    g.arc(14, 14, 12, Phaser.Math.DegToRad(-40), Phaser.Math.DegToRad(40));
    g.strokePath();
  });

  // ---- fragments ----
  const fragColors = { home: 0x9be15d, blog: 0x5db3e1, projects: 0xe1b95d };
  Object.entries(fragColors).forEach(([id, color]) => {
    propTexture(scene, `fragment-${id}`, 20, 20, (g) => {
      g.fillStyle(color, 1);
      g.fillRect(6, 0, 8, 8);
      g.fillRect(0, 6, 20, 8);
      g.fillRect(6, 12, 8, 8);
      g.lineStyle(1, 0xffffff, 0.8);
      g.strokeRect(0, 0, 20, 20);
    });
  });

  // ---- portal ----
  propTexture(scene, 'portal', 48, 64, (g) => {
    g.lineStyle(4, 0xb583f0, 1);
    g.strokeEllipse(24, 32, 34, 56);
    g.fillStyle(0x6f2fd6, 0.5);
    g.fillEllipse(24, 32, 26, 48);
    g.fillStyle(0xd9baff, 0.6);
    g.fillEllipse(24, 32, 12, 30);
  });

  // ---- enemies ----
  propTexture(scene, 'skeleton', 20, 26, (g) => {
    g.fillStyle(0xd8d3c4, 1);
    g.fillRect(6, 0, 8, 8);
    g.fillRect(4, 8, 12, 12);
    g.fillRect(2, 20, 6, 6);
    g.fillRect(12, 20, 6, 6);
    g.fillStyle(0x1a1a1a, 1);
    g.fillRect(8, 2, 2, 2);
    g.fillRect(12, 2, 2, 2);
  });

  propTexture(scene, 'ghost', 22, 26, (g) => {
    g.fillStyle(0xcfe8ff, 0.55);
    g.fillEllipse(11, 12, 20, 20);
    g.fillTriangle(1, 14, 21, 14, 11, 26);
    g.fillStyle(0x1a2a3a, 0.8);
    g.fillRect(6, 8, 3, 4);
    g.fillRect(13, 8, 3, 4);
  });

  propTexture(scene, 'glitch', 20, 20, (g) => {
    const colors = [0xff2fd6, 0x2fe1ff, 0xdfff2f];
    for (let i = 0; i < 10; i++) {
      g.fillStyle(Phaser.Utils.Array.GetRandom(colors), 0.8);
      g.fillRect(Math.random() * 16, Math.random() * 16, 6, 3);
    }
  });

  propTexture(scene, 'brokenlink', 40, 14, (g) => {
    g.fillStyle(0xff3b3b, 1);
    g.fillRect(0, 0, 40, 14);
    g.fillStyle(0x1a0000, 1);
    g.fillRect(2, 2, 36, 10);
  });

  // ---- particles ----
  propTexture(scene, 'spark', 6, 6, (g) => {
    g.fillStyle(0xffffff, 1);
    g.fillCircle(3, 3, 3);
  });
  propTexture(scene, 'torch-flame', 8, 12, (g) => {
    g.fillStyle(0xff8a2b, 1);
    g.fillTriangle(4, 0, 0, 12, 8, 12);
  });

  // ---- decorative props per area ----
  propTexture(scene, 'statue', 24, 40, (g) => {
    g.fillStyle(0x4a4a55, 1);
    g.fillRect(4, 0, 16, 28);
    g.fillRect(0, 28, 24, 12);
  });
  propTexture(scene, 'signpost', 26, 34, (g) => {
    g.fillStyle(0x5a3a1a, 1);
    g.fillRect(11, 10, 4, 24);
    g.fillStyle(0x8a5a2a, 1);
    g.fillRect(0, 0, 26, 12);
  });
  propTexture(scene, 'bookshelf', 30, 46, (g) => {
    g.fillStyle(0x3a2a1a, 1);
    g.fillRect(0, 0, 30, 46);
    const bookColors = [0x8a2a2a, 0x2a5a8a, 0x2a8a4a, 0x8a7a2a];
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6; i++) {
        g.fillStyle(Phaser.Utils.Array.GetRandom(bookColors), 1);
        g.fillRect(2 + i * 4, 4 + row * 14, 3, 12);
      }
    }
  });
  propTexture(scene, 'terminal', 26, 28, (g) => {
    g.fillStyle(0x1a1a1a, 1);
    g.fillRect(0, 0, 26, 22);
    g.fillStyle(0x2fff6a, 0.9);
    g.fillRect(3, 3, 20, 16);
    g.fillStyle(0x333333, 1);
    g.fillRect(6, 22, 14, 6);
  });
  propTexture(scene, 'workbench', 40, 24, (g) => {
    g.fillStyle(0x5a4326, 1);
    g.fillRect(0, 10, 40, 8);
    g.fillStyle(0x2a1e10, 1);
    g.fillRect(2, 18, 5, 6);
    g.fillRect(33, 18, 5, 6);
  });
  propTexture(scene, 'brokenrobot', 24, 30, (g) => {
    g.fillStyle(0x8a8a8a, 1);
    g.fillRect(4, 0, 16, 16);
    g.fillRect(0, 16, 24, 14);
    g.fillStyle(0xff3b3b, 1);
    g.fillRect(8, 4, 4, 4);
    g.fillStyle(0x333333, 1);
    g.fillRect(16, 4, 4, 4);
  });
  propTexture(scene, 'blueprint', 26, 20, (g) => {
    g.fillStyle(0x1e3a5a, 1);
    g.fillRect(0, 0, 26, 20);
    g.lineStyle(1, 0xbcdfff, 0.8);
    g.strokeRect(3, 3, 20, 14);
    g.lineBetween(3, 10, 23, 10);
  });
  propTexture(scene, 'floatingpaper', 16, 20, (g) => {
    g.fillStyle(0xe8e0c9, 0.9);
    g.fillRect(0, 0, 16, 20);
    g.lineStyle(1, 0x999, 0.6);
    for (let y = 4; y < 20; y += 4) g.lineBetween(2, y, 14, y);
  });

  // 1x1 white pixel for tinting / debug
  propTexture(scene, 'pixel', 1, 1, (g) => {
    g.fillStyle(0xffffff, 1);
    g.fillRect(0, 0, 1, 1);
  });
}

export const TILE_SIZE = TILE;
