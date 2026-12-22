# Visual Flair

Kartik Chhabra’s event management and live production portfolio, built with React, TypeScript and Vite.

## Review the site

Run `npm run draft` to create Visual-Flair.html for offline viewing. The hero uses two local portrait layers and respects reduced motion.

The Events section links to the GRAFEST collection at #/grafest. The edition pages are #/grafest/2025, #/grafest/2026-dehradun and #/grafest/2026-bhimtal. The other pages are #/supercharge, #/organising-committee, #/revfest, #/jeevanjali, #/dandiya-night and #/dj. These links work on static hosts without special routing rules.

Lenis smooths mouse-wheel input. Section links skip the pinned album when crossing it. Native touch gestures and reduced-motion preferences are preserved.

The Album at #album shuffles as you scroll. Use the arrows to step through individual cards or switch to Grid view to filter by event. The grid is the default for visitors who prefer reduced motion. Open an image or clip to see the full frame. Use swipe gestures or arrow keys to navigate, and Escape to close.

## Development

Use Node.js 22.12+ or 24. From this project folder run `npm ci` once and `npm run dev` to work locally. Run `npm run draft` to check TypeScript, build the static site in dist and regenerate the standalone HTML. Run `npm run preview` to review the production build. Only the files inside dist are needed for hosting.

## Add another event

1. Put web-ready images in public/events under the same path as the event slug. Each photo has a large .webp and a smaller -sm.webp thumbnail. For a video include an MP4 and a -sm.webp poster.
2. Add the event to editions or projects in src/portfolio.ts. Media entries use the filename without an extension, caption, alt text and vertical crop position. Mark landscape shots with the fifth argument to photo(). The first image is the lead photo.
3. The stack and filtered grid include new media automatically. Check the three festival banner images in src/Events.tsx when changing the lineup.
4. Run `npm run draft` and review the desktop and mobile layouts.

Contact details are in src/portfolio.ts. The opening scene and navigation are in src/Opening.tsx, the album in src/Album.tsx and the full-screen viewer in src/Viewer.tsx.
