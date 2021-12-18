const fs = require("fs");
const path = require("path");
const IdeaCapture = require("../src/idea-capture");

const ideasPath = path.join(__dirname, "../ideas.json");

function resetIdeas() {
  fs.writeFileSync(ideasPath, JSON.stringify([]));
}

resetIdeas();

IdeaCapture.update(["TestEntry", "#test", "checks", "writing"]);

const saved = JSON.parse(fs.readFileSync(ideasPath, "utf8"));

if (saved.length !== 1 || saved[0].title !== "TestEntry") {
  console.error("Capture test failed");
  process.exit(1);
}

console.log("Capture test passed");
