# Isnanlab Lego Explainer starter

Copy this directory to a new project. The sample composition `VerticalExplainer` runs at 1080 × 1920 and 30 fps. It previews a tracking shot on the forest road, the blocky character driving, and a close-up of the wheel assembly. Replace these sample shots with the beats of your own story.

```sh
pnpm install
pnpm studio
pnpm render
```

## Cast and character previews

Copy `character/cast.example.json` to `character/cast.json` and add one entry per character. Give each character a unique `id`, a name, a style description, and their appearance settings. Set `leadCharacterId` to select the driver in `VerticalExplainer`, or omit it to use the first character.

```sh
pnpm character:preview --props=character/cast.json
pnpm render --props=character/cast.json
```

The `CharacterPreview` composition exports one full-body PNG per character to `out/characters` in cast order. Show the previews for approval before rendering with the new cast.

Customize each character with `character/creator.html` and its **Export JSON** button. Paste the exported `appearance` object into the corresponding cast entry. Existing single-character presets such as `character/preset.json` still work with `pnpm render --props=path/to/preset.json`.

To build a character from an image, give the coding agent the reference and the character's name. The agent matches the visible traits to the editable LEGO-style rig and renders the cast preview for approval. Use the optional `referenceImages` array on a cast entry to record the local reference paths for comparison.

The original editor loads Three.js from a CDN. The video uses the local rig in `src/character-rig.js`. Run `pnpm character:import` after changing the editor's source geometry. For colors, outfits, and accessories, pass a preset directly.

- `src/index.tsx` contains the preview sequence, portrait format, and preset schema.
- `src/FilmModels.tsx` contains the procedural car, driver, road, trees, rain, and lighting props.
- `src/FilmShots.tsx` contains the frame-based camera and shot components, including the cockpit, pedal, and brake assembly.
