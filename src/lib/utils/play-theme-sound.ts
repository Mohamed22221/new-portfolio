/** One low, muted note per theme, in hertz. Dark is the lower one. */
const notes = { light: 494, dark: 392 } as const;

/** In seconds: long enough to hear as a note, too short to ring like a bell. */
const LENGTH = 0.24;
const VOLUME = 0.11;

let audioContext: AudioContext | undefined;

/**
 * A soft tap, like a fingertip on wood, made with Web Audio so there is no file to load. Call it
 * from a click, because browsers block sound before one.
 */
export function playThemeSound(theme: "light" | "dark") {
  if (!("AudioContext" in window)) return;

  audioContext ??= new AudioContext();
  // The browser suspends an idle context, and a refused resume only means no sound.
  audioContext.resume().catch(() => undefined);

  const start = audioContext.currentTime + 0.01;
  const end = start + LENGTH;

  // The filter closes quickly, so the brightness is gone after the first touch.
  const tone = new OscillatorNode(audioContext, { type: "triangle", frequency: notes[theme] });
  const warmth = new BiquadFilterNode(audioContext, { type: "lowpass", frequency: 1800, Q: 0.3 });
  const level = new GainNode(audioContext, { gain: 0 });
  warmth.frequency.setValueAtTime(1800, start);
  warmth.frequency.exponentialRampToValueAtTime(400, start + 0.08);
  level.gain.setValueAtTime(0, start);
  level.gain.linearRampToValueAtTime(VOLUME, start + 0.005);
  level.gain.exponentialRampToValueAtTime(0.0001, end);

  tone.connect(warmth).connect(level).connect(audioContext.destination);
  tone.start(start);
  tone.stop(end);
}
