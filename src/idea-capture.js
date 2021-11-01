const fs = require("fs");
const path = require("path");

const ideasPath = path.join(__dirname, "../ideas.json");

function _loadIdeas() {
  try {
    return JSON.parse(fs.readFileSync(ideasPath, "utf8"));
  } catch (err) {
    return [];
  }
}

function _saveIdeas(ideas) {
  fs.writeFileSync(ideasPath, JSON.stringify(ideas, null, 2));
}

class IdeaCapture {
  static list() {
    const ideas = _loadIdeas();
    if (!ideas.length) {
      console.log("No ideas yet. Capture one with `trailforge capture`");
      return;
    }
    ideas.forEach((idea, index) => {
      console.log(`${index + 1}. ${idea.title} [${idea.tags.join(", ")}]`);
      if (idea.notes) console.log(`   Notes: ${idea.notes}`);
    });
  }

  static update(parts) {
    const [title, ...rest] = parts;
    const tags = rest.filter((token) => token.startsWith("#"));
    const notes = rest.filter((token) => !token.startsWith("#")).join(" ");
    const idea = {
      title,
      tags,
      notes,
      capturedAt: new Date().toISOString()
    };
    const ideas = _loadIdeas();
    ideas.push(idea);
    _saveIdeas(ideas);
    console.log("Captured idea:", title);
  }
}

module.exports = IdeaCapture;
