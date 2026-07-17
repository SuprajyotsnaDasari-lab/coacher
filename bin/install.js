#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const os = require("os");

const projectMode = process.argv.includes("--project");

const targetDir = projectMode
  ? path.join(process.cwd(), ".claude", "skills", "coacher")
  : path.join(os.homedir(), ".claude", "skills", "coacher");

const sourceFile = path.join(__dirname, "..", "coacher", "SKILL.md");
const targetFile = path.join(targetDir, "SKILL.md");

fs.mkdirSync(targetDir, { recursive: true });
fs.copyFileSync(sourceFile, targetFile);

console.log(`coacher installed to ${targetFile}`);
console.log("Restart Claude Code to activate it.");
if (!projectMode) {
  console.log("(Run with --project to install into this project instead.)");
}
