# Dracula for Claude Code (mod)

> Every [Dracula](https://draculatheme.com) flavor for [Claude Code](https://claude.com/product/claude-code) as a mod: classic Dracula and the light Alucard, with an optional animated night-sky backdrop.

Claude Code already ships the classic dark Dracula ([dracula/claude-code](https://github.com/dracula/claude-code)). This mod adds Alucard and the animated backdrop, and lets you switch from the prompt.

## Variants

| Name              | Mode  | Background |
| ----------------- | ----- | ---------- |
| `dracula`         | dark  | `#282A36`  |
| `alucard`         | light | `#FFFBEB`  |

## Install

At the prompt of a terminal session:

```
/plugin install dracula --marketplace Abbabon/dracula-claude-code
```

From a shell:

```bash
claude plugin install dracula --marketplace Abbabon/dracula-claude-code
```

Answer `y` to add the marketplace, then pick a scope (user is the usual one).

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Abbabon/dracula-claude-code`, then **Add plugin**.

## Use

```
/dracula                  show the current variant and the list
/dracula alucard          switch variant
/dracula animation on     moon, twinkling stars and drifting bats behind the chat
/dracula animation off    plain background (the default)
```

Your choice is remembered across sessions.

The look draws in the Claude desktop app (Code tab). The terminal keeps its own theme; for that, use [dracula/claude-code-cli](https://github.com/dracula/claude-code-cli). The animation is off by default, is slow by design, and holds still when your system asks for reduced motion.

## Develop

```bash
claude plugin validate .
claude plugin test .
```

`hooks/palettes.ts` holds the colors, `hooks/look.ts` turns one into a Claude Code theme, `hooks/scene.ts` draws the backdrop, and `hooks/register.tsx` wires the `/dracula` command. `hooks/make-colors.*` is copied unchanged from Claude Code's plugin-authoring skill.

## Credits

Dracula is by [Zeno Rocha](https://github.com/zenorocha) and the Dracula Theme team. This is an unofficial community mod. If you like it, [Dracula PRO](https://draculatheme.com/pro) funds the project.

## License

[MIT License](./LICENSE)
