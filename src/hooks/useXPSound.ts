import { useCallback, useRef } from 'react';

export type SoundType = 'startup' | 'start' | 'minimize' | 'restore' | 'close' | 'click' | 'notify' | 'error' | 'logoff';

type Tone = { frequency: number; duration: number; wave?: OscillatorType; gain?: number; delay?: number };

const soundSequences: Record<SoundType, Tone[]> = {
  startup: [
    { frequency: 523.25, duration: 0.16, delay: 0.00, gain: 0.075 },
    { frequency: 659.25, duration: 0.18, delay: 0.15, gain: 0.075 },
    { frequency: 783.99, duration: 0.22, delay: 0.32, gain: 0.08 },
    { frequency: 1046.5, duration: 0.42, delay: 0.54, gain: 0.085 },
  ],
  start: [{ frequency: 660, duration: 0.07, gain: 0.045 }, { frequency: 880, duration: 0.09, delay: 0.055, gain: 0.04 }],
  minimize: [{ frequency: 620, duration: 0.07, gain: 0.035 }, { frequency: 440, duration: 0.10, delay: 0.055, gain: 0.03 }],
  restore: [{ frequency: 440, duration: 0.08, gain: 0.035 }, { frequency: 660, duration: 0.11, delay: 0.06, gain: 0.04 }],
  close: [{ frequency: 520, duration: 0.07, gain: 0.035 }, { frequency: 350, duration: 0.12, delay: 0.05, gain: 0.03 }],
  click: [{ frequency: 720, duration: 0.035, wave: 'square', gain: 0.018 }],
  notify: [{ frequency: 880, duration: 0.12, gain: 0.045 }, { frequency: 1174.66, duration: 0.18, delay: 0.12, gain: 0.045 }],
  error: [{ frequency: 260, duration: 0.16, wave: 'triangle', gain: 0.05 }, { frequency: 190, duration: 0.22, delay: 0.13, wave: 'triangle', gain: 0.05 }],
  logoff: [{ frequency: 783.99, duration: 0.16, gain: 0.06 }, { frequency: 659.25, duration: 0.18, delay: 0.16, gain: 0.055 }, { frequency: 523.25, duration: 0.32, delay: 0.34, gain: 0.05 }],
};

export const useXPSound = () => {
  const isMuted = useRef(false);
  const audioContext = useRef<AudioContext | null>(null);
  const startupPending = useRef(false);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioContext.current) audioContext.current = new AudioContextClass();
    return audioContext.current;
  }, []);

  const playSequence = useCallback((type: SoundType) => {
    const context = getContext();
    if (!context) return false;
    if (context.state === 'suspended') void context.resume();
    const now = context.currentTime;
    soundSequences[type].forEach((tone) => {
      const startAt = now + (tone.delay || 0);
      const oscillator = context.createOscillator();
      const volume = context.createGain();
      oscillator.type = tone.wave || 'sine';
      oscillator.frequency.setValueAtTime(tone.frequency, startAt);
      const peak = tone.gain ?? 0.04;
      volume.gain.setValueAtTime(0.0001, startAt);
      volume.gain.exponentialRampToValueAtTime(peak, startAt + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, startAt + tone.duration);
      oscillator.connect(volume);
      volume.connect(context.destination);
      oscillator.start(startAt);
      oscillator.stop(startAt + tone.duration + 0.02);
    });
    return true;
  }, [getContext]);

  const playSound = useCallback((type: SoundType) => {
    if (isMuted.current) return;
    if (type === 'startup') {
      // Browsers block audio autoplay; defer the startup chime until the visitor's first interaction.
      startupPending.current = true;
      return;
    }
    if (startupPending.current) {
      startupPending.current = false;
      playSequence('startup');
    }
    playSequence(type);
  }, [playSequence]);

  const setMuted = useCallback((muted: boolean) => { isMuted.current = muted; }, []);
  const toggleMute = useCallback(() => { isMuted.current = !isMuted.current; return isMuted.current; }, []);
  return { playSound, setMuted, toggleMute };
};

export default useXPSound;
