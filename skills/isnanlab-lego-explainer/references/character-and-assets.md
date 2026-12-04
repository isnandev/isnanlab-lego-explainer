# Character and asset workflow

## Confirm character design

For a video that needs characters, use the user's current configuration or approved designs when available. If there is no setup, ask before building the cast. In one short question, collect the number of characters, their names and roles, and appearance preferences such as hair, skin tone, clothing, colors, and accessories. Offer proposals when the user delegates design choices. The bundled example is a reference for JSON structure.

Copy [the example cast](../assets/remotion-three-template/character/cast.example.json) to `character/cast.json` in the target project and give each character an entry in `characters`. Set a unique stable `id`, a visible `name`, a `style` description, and the actual `appearance` values. The required appearance fields are skin tone, hair style and color, upper garment and its color, trouser color, and shoe color. The base rig also supports eye color and shape, expression, facial hair, marks, glasses, accent color, and a belt. `role` is optional. Choose `leadCharacterId` to indicate which character leads the sample composition. In new scenes, select character entries by `id` so that movement and camera changes preserve the same design and costume.

Render the cast as PNGs with `pnpm character:preview --props=character/cast.json` and match the output frames in `out/characters` to the order of the `characters` array. Share the actual previews with the user and label them by name. If they request a change, update that character's config and present the revised preview. Obtain approval for new or redesigned characters before production. If rendering is blocked, explain the blocker and keep approval pending until the preview is available.

When a character is based on a supplied image, follow the [image-to-character workflow](image-to-character.md) to map its visible features and review the likeness in LEGO style.

## Work with the character rig

The [starter](../assets/remotion-three-template/README.md) includes an offline-renderable Three.js model in `src/character-rig.js` and the browser editor at `character/creator.html`. The editor uses its original CDN imports. Edit a character in the editor, export JSON, and use its `appearance` values in the cast entry. Legacy single-character version 1 presets can still be passed directly to the sample film with `--props=path/to/preset.json`. The rig supplies defaults for optional appearance fields.

When the source creator's geometry changes, run `pnpm character:import` from the copied template to extract the rig again. For another compatible copy of the editor, run `node scripts/import-character.mjs path/to/creator.html`. The importer targets the included creator's source structure. Keep the generated module with the project so rendering can run independently of the browser editor.

Mount one rig per actor. Its `setFrame(frame, fps, pose)` sets the base animation. For a custom pose, set the exposed joints after calling it. Set every animated transform explicitly from the frame so scrubbing and parallel renders agree. Use the cockpit example to see how a character can grip a prop and react to an event. Check default and changed presets in rendered stills when building or editing this integration.

Take the model, lighting, and prop components you need from `src/FilmModels.tsx` and `src/FilmShots.tsx`. Change the scene geography and blocking to match the new story. The preview's forest road, steering wheel, and brake mechanism are practical objects for testing the camera and render pipeline.
