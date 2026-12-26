// A light-switch click, synthesized so there's no audio file to load: a sharp
// burst of filtered noise for the snap, over a short low thump for the body.
// Shared by the pull cord, the footer switch, and the "D" shortcut. Below it,
// playKey: the keyboard sound the page's buttons make (components/KeySounds.tsx).

let audio: AudioContext | null = null;
let noise: AudioBuffer | null = null;

// Creating an AudioContext can take tens of milliseconds, so callers warm it on
// pointerdown (a real user gesture) instead of at the moment the click plays.
export function warmClick() {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume();
    if (!noise) {
      noise = audio.createBuffer(1, Math.round(audio.sampleRate * 0.03), audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
  } catch {}
}

export function playClick() {
  try {
    warmClick();
    if (!audio || !noise) return;
    const t = audio.currentTime;

    // The snap: bright, very short noise.
    const snap = audio.createBufferSource();
    snap.buffer = noise;
    const band = audio.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 3200;
    band.Q.value = 1.2;
    const snapGain = audio.createGain();
    snapGain.gain.setValueAtTime(0.9, t);
    snapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.025);
    snap.connect(band).connect(snapGain).connect(audio.destination);
    snap.start(t);
    snap.stop(t + 0.03);

    // The body: a quick low knock from the switch housing.
    const body = audio.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(180, t);
    body.frequency.exponentialRampToValueAtTime(70, t + 0.04);
    const bodyGain = audio.createGain();
    bodyGain.gain.setValueAtTime(0.35, t);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    body.connect(bodyGain).connect(audio.destination);
    body.start(t);
    body.stop(t + 0.06);
  } catch {}
}

// A mechanical keyboard key, the smooth "thock" of a lubed linear switch: on
// the way down a deep, rounded knock with a soft clack on top; on the way back
// up a lighter, higher tick. Each press is pitched a little differently so a
// run of presses doesn't sound robotic.
export function playKey(phase: "down" | "up") {
  try {
    warmClick();
    if (!audio || !noise) return;
    const t = audio.currentTime;
    const vary = 0.92 + Math.random() * 0.16;
    const out = audio.createGain();
    out.gain.value = phase === "down" ? 0.55 : 0.3;
    out.connect(audio.destination);

    // The clack: a short burst of noise, muffled for the down stroke.
    const clack = audio.createBufferSource();
    clack.buffer = noise;
    clack.playbackRate.value = vary;
    const tone = audio.createBiquadFilter();
    tone.type = phase === "down" ? "lowpass" : "bandpass";
    tone.frequency.value = (phase === "down" ? 2200 : 3400) * vary;
    tone.Q.value = phase === "down" ? 0.8 : 1.4;
    const clackGain = audio.createGain();
    clackGain.gain.setValueAtTime(phase === "down" ? 0.8 : 0.6, t);
    clackGain.gain.exponentialRampToValueAtTime(0.001, t + (phase === "down" ? 0.018 : 0.012));
    clack.connect(tone).connect(clackGain).connect(out);
    clack.start(t);
    clack.stop(t + 0.03);

    if (phase === "up") return;

    // The thock: the keycap bottoming out on the plate, a quick falling tone.
    const thock = audio.createOscillator();
    thock.type = "sine";
    thock.frequency.setValueAtTime(240 * vary, t);
    thock.frequency.exponentialRampToValueAtTime(105 * vary, t + 0.035);
    const thockGain = audio.createGain();
    thockGain.gain.setValueAtTime(0.0001, t);
    thockGain.gain.exponentialRampToValueAtTime(0.5, t + 0.002);
    thockGain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    thock.connect(thockGain).connect(out);
    thock.start(t);
    thock.stop(t + 0.07);
  } catch {}
}
