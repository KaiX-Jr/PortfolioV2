export function playNote(audio: AudioContext, output: GainNode) {
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const envelope = audio.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(520, now);
  oscillator.frequency.exponentialRampToValueAtTime(420, now + .11);
  envelope.gain.setValueAtTime(.001, now);
  envelope.gain.exponentialRampToValueAtTime(.075, now + .012);
  envelope.gain.exponentialRampToValueAtTime(.001, now + .14);
  oscillator.connect(envelope).connect(output);
  oscillator.start(now);
  oscillator.stop(now + .15);
  oscillator.onended = () => {
    oscillator.disconnect();
    envelope.disconnect();
  };
}
