const prompts = [
  "What if the app acted like a digital sketchbook for unfinished classes?",
  "Blend a habit tracker with on-the-fly research bookmarks.",
  "Turn a daily walk into a micro project generator.",
  "Imagine a bot that turns your text snippets into mini-story arcs.",
  "Combine tutorial fragments into a lightning learning sprint."
];

const randomPrompt = prompts[Math.floor(Math.random() * prompts.length)];

console.log("Inspiration hit:", randomPrompt);
