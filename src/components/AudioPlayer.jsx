import { Volume2, VolumeX } from 'lucide-react';
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { weddingData } from '../data/weddingData';

// Frekuensi pentatonis Jawa rendah & hangat (Hz) — oktaf 3–4 agar bebas nada melengking
const SCALES = {
  pelog: [146.83, 155.56, 174.61, 220.0, 233.08, 293.66],
  slendro: [130.81, 146.83, 164.81, 196.0, 220.0, 261.63],
};

// Pola melodi balungan pelan 8 ketuk berulang
const BALUNGAN_PATTERN = [0, 2, 3, 2, 4, 3, 1, 0];

const AudioPlayer = forwardRef(function AudioPlayer({ isOpen }, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState('mp3'); // 'mp3' | 'synth'

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const filterRef = useRef(null);
  const synthTimerRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const stepRef = useRef(0);
  const modeRef = useRef('mp3');
  const wantPlayRef = useRef(false);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      masterGainRef.current.gain.cancelScheduledValues(now);
      masterGainRef.current.gain.setValueAtTime(
        masterGainRef.current.gain.value,
        now,
      );
      masterGainRef.current.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }, []);

  const playSiterPluck = useCallback((ctx, masterGain, freq, isGong) => {
    const now = ctx.currentTime;

    const oscFundamental = ctx.createOscillator();
    const oscOverTone = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    oscFundamental.type = 'sine';
    oscFundamental.frequency.setValueAtTime(freq, now);

    // Harmonik halus menyerupai petikan siter sebelum dilembutkan low-pass filter
    oscOverTone.type = 'triangle';
    oscOverTone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(isGong ? 0.08 : 0.12, now);

    const peak = isGong ? 0.5 : 0.36;
    const attack = isGong ? 0.08 : 0.055;
    const decay = isGong ? 4.2 : 3.0;

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + attack);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    oscFundamental.connect(noteGain);
    oscOverTone.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(masterGain);

    oscFundamental.start(now);
    oscOverTone.start(now);
    oscFundamental.stop(now + decay + 0.08);
    oscOverTone.stop(now + decay + 0.08);
  }, []);

  const startSynth = useCallback(async () => {
    // Pastikan MP3 berhenti total sebelum menyalakan fallback synth agar tidak double
    clearFadeTimer();
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    if (synthTimerRef.current) {
      return true;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      if (!ctxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        const lowPass = ctx.createBiquadFilter();

        lowPass.type = 'lowpass';
        lowPass.frequency.setValueAtTime(680, ctx.currentTime);
        lowPass.Q.setValueAtTime(0.7, ctx.currentTime);

        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.connect(lowPass);
        lowPass.connect(ctx.destination);

        ctxRef.current = ctx;
        masterGainRef.current = masterGain;
        filterRef.current = lowPass;
      }

      if (ctxRef.current.state === 'suspended') {
        await ctxRef.current.resume();
      }

      const ctx = ctxRef.current;
      const masterGain = masterGainRef.current;
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(0.11, now + 2.2);

      const scale = SCALES[weddingData.audio.fallbackScale] || SCALES.pelog;

      const triggerStep = () => {
        const idx = stepRef.current % BALUNGAN_PATTERN.length;
        const noteIndex = BALUNGAN_PATTERN[idx];
        const freq = scale[noteIndex] || scale[0];
        playSiterPluck(ctx, masterGain, freq, false);
        if (idx === 0) {
          playSiterPluck(ctx, masterGain, freq / 2, true);
        }
        stepRef.current += 1;
      };

      triggerStep();
      synthTimerRef.current = window.setInterval(triggerStep, 1500);

      modeRef.current = 'synth';
      setMode('synth');
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [playSiterPluck]);

  const fadeInMp3 = useCallback((audioEl) => {
    clearFadeTimer();
    const target = 0.6;
    const step = 0.05;
    audioEl.volume = 0.15;
    fadeTimerRef.current = window.setInterval(() => {
      if (!audioEl || audioEl !== audioRef.current) {
        clearFadeTimer();
        return;
      }
      if (audioEl.paused && audioEl.readyState >= 2) {
        clearFadeTimer();
        return;
      }
      const next = Math.min(target, audioEl.volume + step);
      audioEl.volume = next;
      if (next >= target) {
        clearFadeTimer();
      }
    }, 100);
  }, [clearFadeTimer]);

  const startPlayback = useCallback(async () => {
    wantPlayRef.current = true;
    if (modeRef.current === 'synth') {
      await startSynth();
      return;
    }

    const audioEl = audioRef.current;
    if (!audioEl) {
      await startSynth();
      return;
    }

    // Pastikan synth mati sebelum memutar MP3 agar tidak bertabrakan
    stopSynth();

    if (!audioEl.paused) {
      setIsPlaying(true);
      return;
    }

    try {
      audioEl.volume = 0.6;
      const playPromise = audioEl.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      if (!wantPlayRef.current || audioEl !== audioRef.current) {
        audioEl.pause();
        return;
      }
      fadeInMp3(audioEl);
      modeRef.current = 'mp3';
      setMode('mp3');
      setIsPlaying(true);
    } catch (err) {
      // Abaikan AbortError karena strict mode / pause cepat, jangan jalankan synth ganda
      if (err?.name === 'AbortError') return;
      await startSynth();
    }
  }, [fadeInMp3, startSynth, stopSynth]);

  const pausePlayback = useCallback(() => {
    wantPlayRef.current = false;
    clearFadeTimer();
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [clearFadeTimer, stopSynth]);

  useImperativeHandle(
    ref,
    () => ({
      start: startPlayback,
      pause: pausePlayback,
    }),
    [startPlayback, pausePlayback],
  );

  useEffect(() => {
    const audioEl = new Audio(weddingData.audio.src);
    audioEl.loop = true;
    audioEl.preload = 'metadata';
    audioEl.volume = 0.6;

    const onError = () => {
      modeRef.current = 'synth';
      setMode('synth');
      if (wantPlayRef.current) {
        startSynth();
      }
    };

    audioEl.addEventListener('error', onError);
    audioRef.current = audioEl;

    return () => {
      clearFadeTimer();
      audioEl.removeEventListener('error', onError);
      audioEl.pause();
      stopSynth();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [clearFadeTimer, startSynth, stopSynth]);

  if (!isOpen) return null;

  const toggleAudio = async () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      await startPlayback();
    }
  };

  return (
    <div className="fixed top-3 right-3 z-40">
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Matikan musik gamelan' : 'Putar musik gamelan'}
        title={
          mode === 'mp3'
            ? weddingData.audio.title
            : `${weddingData.audio.title} (Sintesis ${weddingData.audio.fallbackScale})`
        }
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#302218] shadow-[0_0_13px_1px_rgba(184,180,184,0.5)] transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-[#302218]" aria-hidden="true" />
        ) : (
          <VolumeX className="h-4 w-4 text-[#302218]/65" aria-hidden="true" />
        )}
      </button>
    </div>
  );
});

export default AudioPlayer;
