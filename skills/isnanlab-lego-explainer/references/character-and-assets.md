# Character and asset workflow

The [starter](../assets/remotion-three-template/README.md) includes an offline-renderable Three.js model in `src/character-rig.js` and the browser editor at `character/creator.html`. The editor uses its original CDN imports. Edit the character in the editor and export JSON, or supply a version 1 preset directly to Remotion as `--props=path/to/preset.json`. Set `appearance` fields for the desired changes. The rig provides its original defaults for the omitted fields.

When the source creator's geometry changes, run `pnpm character:import` from the copied template to extract the rig again. For another compatible copy of the editor, run `node scripts/import-character.mjs path/to/creator.html`. The importer targets the included creator's source structure. Keep the generated module with the project so rendering can run independently of the browser editor.

Mount one rig per actor. Its `setFrame(frame, fps, pose)` sets the base animation. For a custom pose, set the exposed joints after calling it. Set every animated transform explicitly from the frame so scrubbing and parallel renders agree. Use the cockpit example to see how a character can grip a prop and react to an event. Check default and changed presets in rendered stills when building or editing this integration.

Take the model, lighting, and prop components you need from `src/FilmModels.tsx` and `src/FilmShots.tsx`. Change the scene geography and blocking to match the new story. The preview's forest road, steering wheel, and brake mechanism are practical objects for testing the camera and render pipeline.
