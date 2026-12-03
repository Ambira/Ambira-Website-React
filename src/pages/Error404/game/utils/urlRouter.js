// Decides which themed area the visitor "falls into" first, based on the
// broken URL they requested, and produces the flavor text for the boot
// terminal. This is the "site-aware 404" touch.

export function resolveEntryFromPath(pathname) {
  const path = (pathname || '/').toLowerCase();

  if (path.startsWith('/blog') || path.includes('metal') || path.includes('article')) {
    return {
      areaKey: 'library',
      lines: [
        `Searching for:`,
        `${pathname}`,
        `...`,
        `FILE CORRUPTED`,
        `Sending request to Recovery Protocol...`,
        `Last known location: BLOG ARCHIVES`,
        `Signal lost.`,
      ],
    };
  }

  if (path.startsWith('/portfolio') || path.startsWith('/projects') || path.startsWith('/art')) {
    return {
      areaKey: 'workshop',
      lines: [
        `Searching for:`,
        `${pathname}`,
        `...`,
        `BUILD ARTIFACT MISSING`,
        `Sending request to Recovery Protocol...`,
        `Last known location: WORKSHOP`,
        `Signal lost.`,
      ],
    };
  }

  if (path.startsWith('/about') || path.startsWith('/contact')) {
    return {
      areaKey: 'home',
      lines: [
        `Searching for:`,
        `${pathname}`,
        `...`,
        `ROUTE UNREACHABLE`,
        `Sending request to Recovery Protocol...`,
        `Last known location: HOME CHAMBER`,
        `Signal lost.`,
      ],
    };
  }

  return {
    areaKey: 'home',
    lines: [
      `Searching for:`,
      `${pathname}`,
      `...`,
      `PAGE NOT FOUND`,
      `Sending request to Recovery Protocol...`,
      `Signal lost.`,
    ],
  };
}
