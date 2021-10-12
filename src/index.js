#!/usr/bin/env node
"use strict";

const { spawn } = require("child_process");
const IdeaCapture = require("./idea-capture");

const args = process.argv.slice(2);

if (args.includes("--help") || args.length === 0) {
  console.log("TrailForge CLI");
  console.log("Usage: trailforge <command> [options]");
  console.log("Commands: capture, list, inspire");
  process.exit(0);
}

if (args[0] === "capture") {
  IdeaCapture.update(args.slice(1));
} else if (args[0] === "list") {
  IdeaCapture.list();
} else if (args[0] === "inspire") {
  spawn("node", ["src/inspire.js"], { stdio: "inherit" });
} else {
  console.error("Unknown command:", args[0]);
  process.exit(1);
}
