---
name: isnanlab-lego-explainer
description: Create and revise cinematic explainer videos with LEGO-style 3D characters, Remotion, and Three.js. Use for narrated storytelling, technical cutaways, named casts, character creation from reference images, and video exports. Includes a runnable vertical template and bundled Remotion and Shot Director references.
---

Default to a vertical **9:16 composition at 1080 × 1920** for new work. Use the aspect ratio explicitly requested by the user. For revisions, preserve the existing format unless the user asks for a new one.

## Confirm the cast before production

For a video with characters, look for the user's existing cast config, character presets, or approved references. If no character setup was provided, ask the user first how many characters they want, their names and roles, and each character's look. Offer editable suggestions for details the user wants help choosing. Use the [character config and preview workflow](references/character-and-assets.md) to render a labeled preview of each new or redesigned character. Share the actual previews and get the user's approval before producing the video with that cast. Script and shot planning can continue while approval is pending.

When the user provides an image for a character, use [image-to-character](references/image-to-character.md). Match the visible features with a reusable 3D rig in LEGO style and submit the converted character preview for approval.

## Build the story

1. Give the main character a concrete goal or problem. Show the place, a cause, a consequential action, and an outcome. Use a consistent world, cast, screen direction, and lighting so the explanation feels like part of the story. For a cinematic revision, rethink the shot order and blocking around the new intent.
2. Make the illustration fill the frame and carry the explanation. Establish the action in a wider view before cutting to a face, hand, mechanism, or surface. Give each shot a clear subject, start and end framing, and a reason to move or hold. Return to the character and show what the mechanism changed. Reserve on-screen text for the title, captions, and indispensable labels. Read [cinematic storytelling](references/cinematic-storytelling.md) when planning or reviewing the story.
3. Fit the story to the vertical frame at the camera. Reposition the camera target and actors, and verify the pose, mechanism, and captions at the edges of the frame. Use the extra height for foreground, subject, and background depth.
4. Use supplied voiceover or an available, authorized TTS tool. When choosing a new TTS provider, default to Gemini Flash TTS Preview on a verified free tier. If setup needs an API key and the user has supplied no usable key, ask before starting Gemini setup. Use [voiceover and TTS](references/voiceover-and-tts.md) for provider setup and timing, and [Human Voice](references/human-voice.md) to write, direct, and audition natural spoken delivery.
5. Time the visuals and captions to those cues. Drive pose, camera, and scene transforms from `useCurrentFrame()` and `useVideoConfig()`. Split the edit into named Remotion sequences and render 3D through `ThreeCanvas`. Read the [Three.js guidance](references/remotion/remotion-markup/3d.md) before implementing 3D.
6. Complete the [quality review](references/quality-review.md) before delivery. Review actual motion and audio, fix findings, and recheck the export. Report any checks you could not perform. Use the [rendering guide](references/remotion/remotion-render/REFERENCE.md) for export options.

## Start from the template

For a new project, copy [the Remotion and Three.js template](assets/remotion-three-template/README.md) to the target project. It includes the Blocky Character Creator, its reusable Three.js rig and importer, a multi-character config and preview composition, and sample road, car, cockpit, rain, and brake cutaway assets.

## Open references as needed

- For shot sizes, camera moves, continuity, and critique, use [Shot Director](references/shot-director/REFERENCE.md).
- For project setup, React markup, audio and captions, Studio, or specialist topics such as maps and rendering infrastructure, use the [bundled Remotion index](references/remotion/REFERENCE.md). Follow its local reference links. Names of individual Remotion skills in older notes refer to the corresponding bundled references.

Upstream snapshots for maintenance are [Remotion Agent Skills 10b5cd0](https://github.com/remotion-dev/skills/tree/10b5cd071dbddba63e0cf14f651a0dea529eae53/skills) and [Shot Director 0e5b3fe](https://github.com/AustinZ21/cinematic-skills/tree/0e5b3fe575740cd022d9ffdec7b7568684c885a5/skills/shot-director).
