// Central config for the three themed areas. AreaScene.js is a single
// reusable scene class that reads one of these objects to build itself,
// satisfying "reusable scenes" instead of three near-duplicate files.

export const AREAS = {
  home: {
    key: 'home',
    title: 'Home Chamber',
    fragmentId: 'home',
    fragmentLabel: 'HOME',
    floorTex: 'floor-home',
    wallTex: 'wall-home',
    objective: 'Explore the collapsed entrance hall and recover the HOME fragment.',
    props: ['statue', 'signpost', 'statue', 'signpost'],
    enemies: [
      { type: 'skeleton', count: 2 },
      { type: 'ghost', count: 1 },
    ],
  },
  library: {
    key: 'library',
    title: 'Archive Library',
    fragmentId: 'blog',
    fragmentLabel: 'BLOG',
    floorTex: 'floor-library',
    wallTex: 'wall-library',
    objective: 'Search the ancient terminals and recover the BLOG fragment.',
    props: ['bookshelf', 'terminal', 'bookshelf', 'floatingpaper'],
    enemies: [
      { type: 'ghost', count: 2 },
      { type: 'glitch', count: 1 },
    ],
  },
  workshop: {
    key: 'workshop',
    title: 'Workshop',
    fragmentId: 'projects',
    fragmentLabel: 'PROJECTS',
    floorTex: 'floor-workshop',
    wallTex: 'wall-workshop',
    objective: 'Repair the machines and recover the PROJECTS fragment.',
    props: ['workbench', 'brokenrobot', 'blueprint', 'workbench'],
    enemies: [
      { type: 'skeleton', count: 1 },
      { type: 'glitch', count: 1 },
      { type: 'brokenlink', count: 2 },
    ],
  },
};

export const AREA_ORDER = ['home', 'library', 'workshop'];
