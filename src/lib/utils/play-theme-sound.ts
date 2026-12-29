let audioContext: AudioContext | undefined;

/**
 * A quiet switch sound made with Web Audio, so there is no file to load. It rises when the lights
 * go on and falls when they go off. Call it from a click, because browsers block sound before one.
 */
export function playThemeSound(theme: "light" | "dark") {
  if (!("AudioContext" in window)) return;

  audioContext ??= new AudioContext();
  // The browser suspends an idle context, and a refused resume only means no sound.
  audioContext.resume().catch(() => undefined);

  const start = audioContext.currentTime + 0.01;
  const end = start + 0.18;
  const [from, to] = theme === "light" ? [440, 880] : [520, 260];

  const tone = new OscillatorNode(audioContext, { type: "triangle", frequency: from });
  const volume = new GainNode(audioContext, { gain: 0 });
  tone.frequency.setValueAtTime(from, start);
  tone.frequency.exponentialRampToValueAtTime(to, start + 0.09);
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(0.12, start + 0.008);
  volume.gain.exponentialRampToValueAtTime(0.0001, end);

  tone.connect(volume).connect(audioContext.destination);
  tone.start(start);
  tone.stop(end);
}
