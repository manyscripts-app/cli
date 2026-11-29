// The /transcript and /creator slash commands, each a small Markdown file.
// Claude Code: ~/.claude/commands/<name>.md, frontmatter + $ARGUMENTS.
// Cursor: ~/.cursor/commands/<name>.md, plain Markdown; text typed after the
// command is sent along with it.
import fs from "node:fs";
import path from "node:path";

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
    description: "Study a creator's videos with ManyScripts: hooks, structure, top videos and new ideas in their style",
    argumentHint: "<creator name or 5-10 video links>",
    inputLabel: "Creator or video links",
    body: `Study this creator's videos with the ManyScripts tools.

1. Videos: use the links given (5 to 10 is right). For a YouTube creator name, call \`searchYouTubeVideos\` with the name, sorted by views, and keep that channel's videos. For a TikTok, Instagram or X creator, ask for 5 to 10 links from their profile. Say first how many videos you will read: each one uses 1 transcript from the user's ManyScripts daily allowance.
2. Call \`extractTranscript\` once per link. Keep the transcript, caption, length, date and view counts. A missing count is unknown, not zero. Skip a video that fails and say which.
3. Report, quoting the creator's own words: the format they repeat; a table of the videos (first line, length, views, hook type); their hooks, structure, length, topics, voice and calls to action; what their most-viewed videos share (say if the pattern is weak); then 3 new video ideas in their style, each with a hook line, 3 to 5 beats and a call to action. Never invent numbers or quotes.
- ${SETUP_HINT}`,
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
