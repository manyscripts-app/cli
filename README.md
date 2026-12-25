# Add a TikTok, YouTube and Instagram transcript MCP server to your AI apps

One command adds the [ManyScripts](https://www.manyscripts.com) MCP server to Claude Code, Cursor, VS Code, Windsurf, Codex and Gemini CLI. Your AI agent can then get the transcript of a TikTok, YouTube, Instagram, X, Facebook, Xiaohongshu (RedNote), Bluesky or LinkedIn video, or the text of a Threads post, from its link.

```bash
npx -y github:manyscripts-app/cli init
```

It finds the AI apps on your computer and adds `https://www.manyscripts.com/api/mcp` to each one. Restart the apps afterwards. You sign in to ManyScripts the first time the server runs. It works on the Free plan.

```bash
npx -y github:manyscripts-app/cli init --dry-run           # show what would change
npx -y github:manyscripts-app/cli init --only cursor,codex # pick apps
```

## The /transcript and /creator commands

In Claude Code and Cursor, the installer also adds 2 slash commands.

```
/transcript https://www.tiktok.com/@user/video/123 summarize it in 3 bullets
/creator Veritasium
```

`/transcript` gets the transcript of a video link and does what you ask with it. `/creator` reads 5 to 10 of a creator's videos and explains their hooks, structure and top videos, then suggests new ideas in their style. It lists the videos of a TikTok or YouTube creator by itself. For an Instagram or X creator, paste their video links.

If you already have a command with the same name, it is left alone. Skip both with `--no-command`.

For the REST API, plans and code examples, see https://www.manyscripts.com/developers.

## What it changes

| App | How |
|---|---|
| Claude Code | `claude mcp add --transport http --scope user` if `claude` is installed, else `~/.claude.json` |
| Claude Desktop | Nothing. It prints the link to add ManyScripts as a connector (the config file only takes local servers) |
| Cursor | `~/.cursor/mcp.json` |
| Windsurf | `~/.config/devin/mcp_config.json` and `~/.codeium/windsurf/mcp_config.json`, where the folder exists |
| VS Code | `code --add-mcp` if `code` is installed, else the user `mcp.json` |
| Codex | `codex mcp add` if `codex` is installed (it opens the sign-in page), else `~/.codex/config.toml` |
| Gemini CLI | `~/.gemini/settings.json` (`httpUrl`) |

Before a file changes, it is copied to `<file>.manyscripts-bak`. Other servers and settings stay as they are. A file that is not plain JSON (for example with comments) is left alone. Running it twice does nothing the second time.

## Sources

Checked 2026-11-26: code.claude.com/docs/en/mcp, support.claude.com/en/articles/11175166, cursor.com/docs/context/mcp, docs.devin.ai/windsurf/plugins/cascade/mcp, code.visualstudio.com/docs/agents/reference/mcp-configuration, learn.chatgpt.com/docs/extend/mcp, geminicli.com/docs/tools/mcp-server.

## License

Copyright (c) 2026 ManyScripts. All rights reserved.
