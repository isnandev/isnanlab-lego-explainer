# Isnanlab Lego Explainer starter

Copy this directory to a new project. The sample composition `VerticalExplainer` runs at 1080 × 1920 and 30 fps. It previews a tracking shot on the forest road, the blocky character driving, and a close-up of the wheel assembly. Replace these sample shots with the beats of your own story.

```sh
pnpm install
pnpm studio
pnpm render
```

Customize the character with `character/creator.html` and its **Export JSON** button. Pass the exported preset into the render with `pnpm render --props=path/to/preset.json`. The sample `character/preset.json` uses the same format.

The original editor loads Three.js from a CDN. The video uses the local rig in `src/character-rig.js`. Run `pnpm character:import` after changing the editor's source geometry. For colors, outfits, and accessories, pass a preset directly.

- `src/index.tsx` contains the preview sequence, portrait format, and preset schema.
- `src/FilmModels.tsx` contains the procedural car, driver, road, trees, rain, and lighting props.
- `src/FilmShots.tsx` contains the frame-based camera and shot components, including the cockpit, pedal, and brake assembly.
