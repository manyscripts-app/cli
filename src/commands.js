// The /transcript slash command, written as a small Markdown file.
// Claude Code: ~/.claude/commands/<name>.md, frontmatter + $ARGUMENTS.
// Cursor: ~/.cursor/commands/<name>.md, plain Markdown; text typed after the
// command is sent along with it.
import fs from "node:fs";
import path from "node:path";

export const COMMAND_NAME = "transcript";
// Marks a file this installer wrote, so a later run may update it.
// A file without it belongs to the user and is never touched.
export const MARKER = "<!-- added by manyscripts-app/cli -->";

const BODY = `Get the transcript of the video link with the ManyScripts \`extractTranscript\` tool.

- If no video link was given, ask for one.
- Show the transcript. If the user asked for more (a summary, quotes, a translation, a new script), do that from the transcript.
- If the ManyScripts tool is not available, tell the user to run \`npx -y github:manyscripts-app/cli init\` and restart this app.`;

export const claudeCodeCommand = () => `---
description: Get the transcript of a TikTok, YouTube, Instagram, X or other video link with ManyScripts
argument-hint: <video link> [what to do with it]
---
${MARKER}
${BODY}

Video link and request: $ARGUMENTS
`;

export const cursorCommand = () => `${MARKER}
${BODY}
`;

/** Returns "added" | "updated" | "already" | "would add" | "would update" | "skipped: <why>". */
export function addCommand({ file, text }, dryRun) {
  if (fs.existsSync(file)) {
    const raw = fs.readFileSync(file, "utf8");
    if (raw === text) return "already";
    if (!raw.includes(MARKER)) return `skipped: you already have a /${COMMAND_NAME} command, left unchanged`;
    if (dryRun) return "would update";
    fs.writeFileSync(file, text);
    return "updated";
  }
  if (dryRun) return "would add";
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return "added";
}
