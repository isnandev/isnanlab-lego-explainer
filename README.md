# Isnanlab Lego Explainer

An Agent Skill for cinematic explainers with blocky 3D characters, Remotion, and Three.js. The starter defaults to vertical 9:16 at 1080 × 1920 and includes the Character Creator, reusable rig, and example scenery and props.

## Install with npx

Run this from the project where you want to use the skill. The repository is public, so GitHub sign-in is optional.

```sh
npx -y skills add isnandev/isnanlab-lego-explainer --skill isnanlab-lego-explainer --agent "*" --copy --yes
```

Add `--global` to install for your user across projects. To choose specific agents, replace `--agent "*"` with their Skills CLI names or run `npx skills add isnandev/isnanlab-lego-explainer` and select them interactively. After installation, use the skill's name in your agent's prompt. [Skills CLI documentation](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

[Copy the Indonesian setup prompt](INSTALL-PROMPT.md) to have a coding agent check a new computer and verify the installation.

## What's included

- [Skill instructions](skills/isnanlab-lego-explainer/SKILL.md) for shot planning, cinematic storytelling, character presets, and technical cutaways.
- [Remotion and Three.js starter](skills/isnanlab-lego-explainer/assets/remotion-three-template/README.md) with the editable character and sample vertical composition.
- [Voiceover setup](skills/isnanlab-lego-explainer/references/voiceover-and-tts.md), [Human Voice](skills/isnanlab-lego-explainer/references/human-voice.md), and [quality review](skills/isnanlab-lego-explainer/references/quality-review.md) for a complete production workflow.
