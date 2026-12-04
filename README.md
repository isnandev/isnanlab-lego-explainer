# Isnanlab Lego Explainer

An Agent Skill for cinematic explainers with blocky 3D characters, Remotion, and Three.js. The starter defaults to vertical 9:16 at 1080 × 1920 and includes the Character Creator, reusable rig, and example scenery and props.

## Install with npx

Run this from the project where you want to use the skill. Authenticate to GitHub with an account that has access to this private repository.

```sh
npx -y skills add isnandev/isnanlab-lego-explainer --skill isnanlab-lego-explainer --agent codex --copy --yes
```

Add `--global` to install for your user across projects. After installation, invoke `$isnanlab-lego-explainer` in Codex or use the skill's name in your prompt. The same package supports other agents through the Skills CLI's `--agent` option. [Skills CLI documentation](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

## What's included

- [Skill instructions](skills/isnanlab-lego-explainer/SKILL.md) for shot planning, cinematic storytelling, character presets, and technical cutaways.
- [Remotion and Three.js starter](skills/isnanlab-lego-explainer/assets/remotion-three-template/README.md) with the editable character and sample vertical composition.
- [Voiceover setup](skills/isnanlab-lego-explainer/references/voiceover-and-tts.md), [Human Voice](skills/isnanlab-lego-explainer/references/human-voice.md), and [quality review](skills/isnanlab-lego-explainer/references/quality-review.md) for a complete production workflow.
