// Render three original, seamless cues. Node only, no remote music dependencies.
import { writeFileSync } from "node:fs";
const rate = 22050;
for (const [name, tempo, roots, phrase] of [
  [
    "dermaga",
    72,
    [48, 45, 41, 43, 48, 52, 41, 43],
    [76, 79, 81, 79, 76, 74, 72, 69, 71, 72, 74, 76],
  ],
  [
    "neon",
    94,
    [45, 41, 48, 43, 45, 41, 48, 47],
    [72, 76, 79, 76, 83, 81, 79, 76, 74, 72, 71, 67],
  ],
  [
    "pagi",
    82,
    [41, 43, 45, 48, 41, 40, 45, 43],
    [69, 72, 76, 79, 81, 76, 74, 69, 72, 67, 71, 74],
  ],
]) {
  const beat = 60 / tempo;
  const size = Math.round(32 * beat * rate),
    samples = new Float32Array(size);
  function pluck(note, start, len, amp, soft = false) {
    const freq = 440 * 2 ** ((note - 69) / 12),
      offset = Math.round(start * beat * rate);
    for (let i = 0; i < len * rate; i++) {
      const t = i / rate,
        phase = 2 * Math.PI * t * freq;
      const wave =
        Math.sin(phase) +
        0.24 * Math.sin(phase * 2.003) +
        0.1 * Math.sin(phase * 3.002) * Math.exp(-4 * t);
      const env =
        (1 - Math.exp(-t * (soft ? 6 : 120))) *
        Math.exp(-t * (soft ? 1 : 2.25)) *
        Math.min(1, (len - t) * 10);
      samples[(offset + i) % size] += amp * env * wave;
    }
  }
  roots.forEach((root, i) => {
    const bar = i * 4;
    const chord = [
      0,
      [40, 45, 52].includes(root) ? 3 : root === 47 ? 3 : 4,
      root === 47 ? 6 : 7,
      12,
    ];
    pluck(root - 12, bar, 3.4, 0.18, true);
    chord.forEach((interval, j) =>
      pluck(root + interval, bar + j * 0.065, 3.9, 0.085, true),
    );
    [0, 2, 1, 3, 2, 1].forEach((j, k) =>
      pluck(
        root + chord[j] + 12,
        bar + [0, 0.5, 1, 2, 2.5, 3.5][k],
        1.95,
        0.07,
      ),
    );
    [0, 1, 2].forEach((j) => {
      const note =
        phrase[(i * 3 + j) % phrase.length] - (i >= 4 && j === 2 ? 12 : 0);
      const start = bar + [0.5, 1.5, 2.5][j];
      pluck(note, start, 2.4, 0.13);
      pluck(note, start + 0.75, 2, 0.032);
    });
    if (name === "neon") {
      for (const pos of [0, 1.5, 2.75]) {
        for (let j = 0; j < rate * 0.33; j++) {
          const time = j / rate;
          samples[(Math.round((bar + pos) * beat * rate) + j) % size] +=
            0.14 *
            Math.sin(
              2 * Math.PI * (49 * time + 2.7 * (1 - Math.exp(-35 * time))),
            ) *
            Math.exp(-13 * time);
        }
      }
    }
  });
  const file = Buffer.alloc(44 + size * 2);
  file.write("RIFF");
  file.writeUInt32LE(file.length - 8, 4);
  file.write("WAVEfmt ", 8);
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20);
  file.writeUInt16LE(1, 22);
  file.writeUInt32LE(rate, 24);
  file.writeUInt32LE(rate * 2, 28);
  file.writeUInt16LE(2, 32);
  file.writeUInt16LE(16, 34);
  file.write("data", 36);
  file.writeUInt32LE(size * 2, 40);
  samples.forEach((v, i) =>
    file.writeInt16LE(Math.round(31000 * Math.tanh(v * 1.7)), 44 + i * 2),
  );
  writeFileSync("public/" + name + ".wav", file);
}
