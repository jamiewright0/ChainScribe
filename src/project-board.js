const mockBoard = [
  { title: "Morning Glitch", status: "draft", mood: "experimental" },
  { title: "Canvas Notes", status: "research", mood: "calm" },
  { title: "Node Compass", status: "paused", mood: "practical" }
];

function listBoard() {
  console.log("TrailForge board snapshot:");
  mockBoard.forEach((card) => {
    console.log(`- ${card.title} | ${card.status} | ${card.mood}`);
  });
}

module.exports = { listBoard };
