# Screenshot library

Upload screenshots directly to one of the folders 01–05. No code editing required.

Each folder represents one transformation. Use these exact base names:
- before-desktop.webp
- after-desktop.webp
- before-mobile.webp
- after-mobile.webp

PNG, JPG and JPEG are also supported (lowercase extensions). If multiple formats exist for a given name, WebP wins, then PNG, JPG, JPEG. Delete old files of other formats when replacing them.

Desktop: 1600 × 1000 (16:10).
Mobile: 900 × 1850 (9:18.5).
Upload only the page viewport, not the device frame or browser chrome.

A folder becomes active automatically when both desktop screenshots exist. Mobile screenshots are optional but recommended; if either is missing the desktop pair is letterboxed on mobile. Incomplete folders are ignored. When at least one pair is active, the demo uses only uploaded pairs; otherwise the original bitmap examples remain available. Random starting pair, arrow navigation and safe random impact points are unchanged.

To replace a pair, overwrite the files with the same filenames and commit. Refresh the GitHub Pages preview after deployment. Five slots are preconfigured; extending beyond five requires a small change to discovery logic.
