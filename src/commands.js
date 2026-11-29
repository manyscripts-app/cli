// The /transcript and /creator slash commands, each a small Markdown file.
// Claude Code: ~/.claude/commands/<name>.md, frontmatter + $ARGUMENTS.
// Cursor: ~/.cursor/commands/<name>.md, plain Markdown; text typed after the
// command is sent along with it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// The /creator method is the same text as the creator-analysis skill
// (github.com/manyscripts-app/skills), copied into templates/creator.md.
const CREATOR_METHOD = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "templates", "creator.md"), "utf8").trim();

// Marks a file this installer wrote, so a later run may update it.
// A file without it belongs to the user and is never touched.
export const MARKER = "<!-- added by manyscripts-app/cli -->";

const SETUP_HINT = "If the ManyScripts tools are not available, tell the user to run `npx -y github:manyscripts-app/cli init` and restart this app.";

export const COMMANDS = [
  {
    name: "transcript",
    description: "Get the transcript of a TikTok, YouTube, Instagram, X or other video link with ManyScripts",
    argumentHint: "<video link> [what to do with it]",
    inputLabel: "Video link and request",
    body: `Get the transcript of the video link with the ManyScripts \`extractTranscript\` tool.

- If no video link was given, ask for one.
- Show the transcript. If the user asked for more (a summary, quotes, a translation, a new script), do that from the transcript.
- ${SETUP_HINT}`,
  },
  {
    name: "creator",
    description: "Study a creator's videos with ManyScripts: hook types, formula, what their top videos do differently, and new ideas in their style",
    argumentHint: "<creator link, @handle, name or video links> [your niche]",
    inputLabel: "Creator or video links, and the user's niche if given",
    body: CREATOR_METHOD,
  },
];

export const claudeCodeCommand = (c) => `---
description: ${c.description}
argument-hint: ${c.argumentHint}
---
${MARKER}
${c.body}

${c.inputLabel}: $ARGUMENTS
`;

export const cursorCommand = (c) => `${MARKER}
${c.body}
`;

/** Returns "added" | "updated" | "already" | "would add" | "would update" | "skipped: <why>". */
export function addCommand({ name, file, text }, dryRun) {
  if (fs.existsSync(file)) {
    const raw = fs.readFileSync(file, "utf8");
    if (raw === text) return "already";
    if (!raw.includes(MARKER)) return `skipped: you already have a /${name} command, left unchanged`;
    if (dryRun) return "would update";
    fs.writeFileSync(file, text);
    return "updated";
  }
  if (dryRun) return "would add";
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return "added";
}
