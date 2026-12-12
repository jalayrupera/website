import { useEffect, useRef, useState } from 'react';
import '../styles/sound.css';

function createAmbience() {
  const context = new AudioContext();
  const rate = 16000;
  const loop = context.createBuffer(1, rate * 40, rate);
  const samples = loop.getChannelData(0);
  const turn = Math.PI * 2;
  let water = 0;

  for (let i = 0; i < samples.length; i++) {
    const phase = turn * i / samples.length;
    const swell = 0.07 + 0.025 * Math.sin(phase * 5) + 0.015 * Math.sin(phase * 7);
    water += 0.065 * (Math.random() * 2 - 1 - water);
    samples[i] = water * swell;
  }

  const chimes = [[4, 440], [6, 659], [15, 494], [23, 330], [26, 440], [32, 587]];
  for (const [start, pitch] of chimes) {
    for (let i = 0; i < rate * 7; i++) {
      const t = i / rate;
      const phase = turn * pitch * t;
      const envelope = 0.012 * (1 - Math.exp(-12 * t)) * Math.exp(-0.9 * t);
      samples[start * rate + i] += envelope * (Math.sin(phase) + 0.13 * Math.sin(phase * 2.76));
    }
  }

  const source = context.createBufferSource();
  const volume = context.createGain();
  volume.gain.value = 0;
  source.buffer = loop;
  source.loop = true;
  source.connect(volume).connect(context.destination);
  source.start();

  let pause;
  return {
    setPlaying(playing) {
      clearTimeout(pause);
      if (playing) context.resume();
      else pause = setTimeout(() => context.suspend(), 800);
      volume.gain.setTargetAtTime(playing ? 1 : 0, context.currentTime, playing ? 0.4 : 0.09);
    },
    close() {
      clearTimeout(pause);
      context.close();
    },
  };
}

export default function Sound() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => () => audio.current?.close(), []);

  function toggle() {
    audio.current ??= createAmbience();
    audio.current.setPlaying(!playing);
    setPlaying(!playing);
  }

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-label="Ambient sound"
      aria-pressed={playing}
      title={playing ? 'Mute ambient sound' : 'Play ambient sound'}
      onClick={toggle}
    >
      {[6, 13, 19, 11, 7].map((height, i) => (
        <span key={height} style={{ height, animationDelay: `-${i * 0.31}s` }} />
      ))}
    </button>
  );
}
