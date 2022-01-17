# TrailForge

TrailForge is a hobbyist CLI/web utility that riffs on the art of capturing micro-project ideas. It blends quick notes, random prompts, and project tracking so a solo creator can keep momentum without feeling like every entry came from a templated generator.

## Features

- command-line idea capture with context tags
- lightweight web preview scaffold for sharing a quick dashboard
- randomness engine to nudge idea variations

## Workflow

1. Capture an idea with tags and optional inspiration notes.
2. Push themed ideas to the quick preview server (simulated for now).
3. Generate random variations to keep the concept fresh.

## Next steps

- flesh out the CLI with interactive prompts
- implement idea storage + retrieval
- wire up the preview generator
- Add a randomness module to keep the feed playful
- Document the sample workflow below

## Usage

Capture a new idea with contextual tags and optional notes:

```
trailforge capture MorningGlitch #daily #sideproject sketch texture & idea mix
```

List captured ideas:

``` 
trailforge list
```

Generate a prompt for the quick preview:

```
trailforge inspire
```

You can peek at the faux board snapshot through `src/project-board.js` and run the quick `tests/capture.test.js` script to keep the idea store honest.
