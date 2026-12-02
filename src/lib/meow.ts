let audioContext: AudioContext | null = null;

export function meow() {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextCtor) return;

    audioContext ??= new AudioContextCtor();
    if (audioContext.state === "suspended") {
      void audioContext.resume();
    }

    const t0 = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    const lfo = audioContext.createOscillator();
    const lfoGain = audioContext.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(430, t0);
    osc.frequency.exponentialRampToValueAtTime(720, t0 + 0.12);
    osc.frequency.exponentialRampToValueAtTime(500, t0 + 0.32);
    osc.frequency.exponentialRampToValueAtTime(330, t0 + 0.58);

    filter.type = "lowpass";
    filter.frequency.value = 1500;
    filter.Q.value = 2;

    lfo.frequency.value = 6;
    lfoGain.gain.value = 20;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.62);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(t0);
    lfo.start(t0);
    osc.stop(t0 + 0.65);
    lfo.stop(t0 + 0.65);
  } catch {
    // Audio can be unavailable; ignore.
  }
}
