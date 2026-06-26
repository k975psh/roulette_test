/**
 * Web Audio API Sound Effects Synthesizer
 * Provides cute, lightweight sound effects for the Bible character roulette app.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Play a cute spinning "tick" sound.
 * @param frequency Higher frequency for faster spins, lower for slower.
 */
export function playTick(frequency: number = 800): void {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Cute retro-game coin/tick tone
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency / 2, ctx.currentTime + 0.05);

    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);

    osc.start();
    osc.stop(ctx.currentTime + 0.07);
  } catch (e) {
    console.warn('Audio play failed', e);
  }
}

/**
 * Play a short rise sound when spinning starts.
 */
export function playSpinStart(): void {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(0.01, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch (e) {
    console.warn(e);
  }
}

/**
 * Play a grand fanfare when a winner is selected!
 */
export function playFanfare(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Helper to play a synthesizer note
    const playNote = (freq: number, start: number, duration: number, type: OscillatorType = 'triangle', volume = 0.12) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      
      // Add subtle vibrato
      if (type === 'sawtooth' || type === 'triangle') {
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.linearRampToValueAtTime(freq * 1.01, start + duration * 0.5);
        osc.frequency.linearRampToValueAtTime(freq * 0.99, start + duration);
      }

      gainNode.gain.setValueAtTime(0.01, start);
      gainNode.gain.linearRampToValueAtTime(volume, start + 0.05);
      gainNode.gain.setValueAtTime(volume, start + duration - 0.08);
      gainNode.gain.exponentialRampToValueAtTime(0.001, start + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + duration);
    };

    // 1. Drumroll-like intro (ascending rumble)
    for (let i = 0; i < 12; i++) {
      const time = now + i * 0.06;
      const freq = 60 + i * 8;
      playNote(freq, time, 0.08, 'sine', 0.2);
    }

    // 2. Brass-like trumpet fanfare chord (C major / G major / C major)
    const delay = 0.72;
    const tempo = 0.16; // Eighth note duration
    
    // Arpeggio leading up
    playNote(261.63, now + delay, tempo, 'sawtooth', 0.08); // C4
    playNote(329.63, now + delay + tempo, tempo, 'sawtooth', 0.08); // E4
    playNote(392.00, now + delay + tempo * 2, tempo, 'sawtooth', 0.08); // G4
    playNote(523.25, now + delay + tempo * 3, tempo * 2, 'sawtooth', 0.1); // C5

    // Triumphant chords!
    const chords = [
      // F major (F4, A4, C5)
      { notes: [349.23, 440.00, 523.25], start: delay + tempo * 5, dur: 0.25 },
      // G major (G4, B4, D5)
      { notes: [392.00, 493.88, 587.33], start: delay + tempo * 7, dur: 0.25 },
      // Big C major (E4, G4, C5, E5)
      { notes: [329.63, 392.00, 523.25, 659.25], start: delay + tempo * 9, dur: 1.2 },
    ];

    chords.forEach((chord) => {
      chord.notes.forEach((freq) => {
        // Play sawtooth for brassy sound, triangle for round sound
        playNote(freq, now + chord.start, chord.dur, 'sawtooth', 0.06);
        playNote(freq, now + chord.start, chord.dur, 'triangle', 0.08);
      });
    });

    // 3. Cute chime bell sounds (high pitch sparkly C-major arpeggio)
    const bellDelay = delay + tempo * 9 + 0.1;
    const bells = [1046.50, 1318.51, 1567.98, 2093.00]; // C6, E6, G6, C7
    bells.forEach((freq, index) => {
      const bellTime = now + bellDelay + index * 0.12;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, bellTime);
      
      gainNode.gain.setValueAtTime(0.08, bellTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, bellTime + 0.4);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(bellTime);
      osc.stop(bellTime + 0.45);
    });

  } catch (e) {
    console.warn('Fanfare failed to play', e);
  }
}
