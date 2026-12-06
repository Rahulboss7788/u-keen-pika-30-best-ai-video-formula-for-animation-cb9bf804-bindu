// Best AI Video Formula for Animation — the Shot-List Formula.
// One table runs the whole film: each scene is a row (shot, prompt, seed,
// voice, music cue) and the reference image is re-attached every scene,
// so the character, sound and look cannot drift between shots.
import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `SHOT-LIST FORMULA: one table runs the film.
TEMPLATE: "[Pixar 3D] [shot]: [Milo sheet] [action], [setting], seed 7, ref milo-ref.png."
WORKFLOW: 1) Make Milo's sheet + ref (small orange tabby, big green eyes, blue scarf). 2) Fill the shot list. 3) Generate scene by scene, re-attach milo-ref.png each shot. 4) Check vs the sheet; re-roll only failures.
TOOLS: Midjourney (ref), Runway Gen-4 (video), ElevenLabs (voices), Resolve (edit). SETTINGS: 9:16, 24fps, warm light, slow push-in.
CHARACTER: same sheet + seed 7 + ref image every shot.
SOUND: Milo = one warm voice; SFX soft rain; MUSIC: piano 70bpm, same motif, swells only in S2.
SHOT LIST (seed 7, ref attached):
S1 wide rain street: Milo walks alone, lantern unlit | piano low, rain loud
S2 close-up lantern: lantern glows gold, rain turns to sparkles | piano swells
S3 wide umbrella: Milo shares light with friends | piano warm, friends giggle
CARRY-OVER: next scene starts from the last frame, same seed, sheet, ref — Milo cannot drift.`;

// The gate: /output/entry.txt, UTF-8, 1-1000 characters, not only whitespace.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`wrote /output/entry.txt: ${[...FORMULA].length} characters`);
