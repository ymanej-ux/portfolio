// Runs after Claude edits a file (see "hooks" in .claude/settings.json).
// Formats only that one file with Prettier. Needs: npm install -g prettier

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const FILE_TYPES = [".html", ".css", ".js", ".json"];

// Claude Code sends details about the edit as JSON text through "stdin" (0 = stdin).
const input = JSON.parse(readFileSync(0, "utf8"));
const projectFolder = process.env.CLAUDE_PROJECT_DIR || input.cwd;
const filePath = input.tool_input?.file_path;

// Other file types: stop quietly (exit 0 = everything is OK).
if (!filePath || !FILE_TYPES.includes(path.extname(filePath).toLowerCase())) process.exit(0);

// Files outside this project: stop quietly. ("..\" or another drive means outside.)
const file = path.resolve(projectFolder, filePath);
const fromProject = path.relative(projectFolder, file);
if (fromProject.startsWith("..") || path.isAbsolute(fromProject) || !existsSync(file)) process.exit(0);

// Find the global Prettier: npm's global folder is one of the folders in PATH.
const prettier = process.env.PATH.split(path.delimiter)
  .map((folder) => path.join(folder, "node_modules", "prettier", "bin", "prettier.cjs"))
  .find(existsSync);
if (!prettier) {
  console.error("Format hook: Prettier not found. Run: npm install -g prettier");
  process.exit(1); // 1 = show a warning, but do not stop Claude
}

const result = spawnSync(process.execPath, [prettier, "--write", "--no-color", file], {
  cwd: projectFolder,
  encoding: "utf8",
});
if (result.status !== 0) {
  console.error("Format hook: Prettier could not format " + fromProject + "\n" + (result.stderr || result.error));
  process.exit(2); // 2 = send this message to Claude, so it can fix the mistake in the code
}
