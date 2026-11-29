# Dracula for [Claude Code](https://claude.com/product/claude-code) (mod)

> A dark theme for [Claude Code](https://claude.com/product/claude-code), as a mod: classic Dracula and the light Alucard, switchable from the prompt, with an optional animated night-sky backdrop.

![Dracula](./screenshot.png)

![Alucard](./screenshot/02-alucard.png)

Claude Code already ships the classic dark Dracula ([dracula/claude-code](https://github.com/dracula/claude-code)). This mod adds Alucard and the animated backdrop, and lets you switch from the prompt.

## Variants

| Name              | Mode  | Background |
| ----------------- | ----- | ---------- |
| `dracula`         | dark  | `#282A36`  |
| `alucard`         | light | `#FFFBEB`  |

## Install

```bash
claude plugin install dracula --marketplace Abbabon/dracula-claude-code
```

Full instructions, including the desktop app, are in [INSTALL.md](./INSTALL.md).

## Use

```
/dracula                  show the current variant and the list
/dracula alucard          switch variant
/dracula animation on     moon, twinkling stars and drifting bats behind the chat
/dracula animation off    plain background (the default)
/dracula alucard on       both at once, in any order
```

Your choice is remembered across sessions.

The look draws in the Claude desktop app (Code tab). The terminal keeps its own theme; for that, use [dracula/claude-code-cli](https://github.com/dracula/claude-code-cli). The animation is off by default, is slow by design, and holds still when your system asks for reduced motion.

## Develop

```bash
claude plugin validate .
claude plugin test .
```

`hooks/palettes.ts` holds the colors, `hooks/look.ts` turns one into a Claude Code theme, `hooks/scene.ts` draws the backdrop, and `hooks/register.tsx` wires the `/dracula` command. `hooks/make-colors.*` is copied unchanged from Claude Code's plugin-authoring skill.

## Team

This theme is maintained by the following person(s) and a bunch of [awesome contributors](https://github.com/Abbabon/dracula-claude-code/graphs/contributors).

| [![Abbabon](https://github.com/Abbabon.png?size=100)](https://github.com/Abbabon) |
| --------------------------------------------------------------------------------- |
| [Abbabon](https://github.com/Abbabon)                                             |

## Community

Join thousands of vampires using Dracula Theme around the world 🦇

- [X (Twitter)](https://x.com/draculatheme) and [Instagram](https://www.instagram.com/draculatheme) - Follow for tips, news, and fun.
- [Discord](https://draculatheme.com/discord-invite) - Hang out and chat with the rest of the clan.
- [GitHub Discussions](https://github.com/dracula/dracula-theme/discussions) - Ask questions and discuss issues.

## Dracula PRO

[![Dracula PRO](./.github/dracula-pro.png)](https://draculatheme.com/pro)

## License

[MIT License](./LICENSE)
