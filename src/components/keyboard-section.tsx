import { useCallback, useEffect, useRef, useState } from "react";
import { Keyboard, KeyboardProvider, type KeyLegend } from "./keyboard";
import MatteSoundToggle from "./matte-sound-toggle";
import { categories, technologies, technologyByCode, type Technology } from "../lib/technologies";

const preferenceKey = "portfolio-keyboard-sound";
const keycapTints: Record<string, string> = {
  Redis: "d82c37",
  Kubernetes: "254db7",
  Docker: "74cbff",
  AWS: "ffad32",
  Canvas2D: "36cfbd",
  WebSockets: "ab84f5",
  "Next.js": "3b4150",
  GitHub: "48445a",
  Vercel: "41474f",
  Fastify: "526574",
  Express: "535965",
  "Socket.IO": "676083",
  Prisma: "337267",
  Rust: "e47145",
  Solana: "a376f5",
  Solidity: "525a71",
  "Google Gemini": "86a9ff",
  wagmi: "57cba2",
  viem: "a995f1",
  Hardhat: "f9d64b",
  Foundry: "f09142",
  Blockchain: "dc9f55",
  "VS Code": "209bdf",
  Zustand: "d9a570",
};

function keycapBrand(tech: Technology): KeyLegend["brand"] {
  const hex = keycapTints[tech.name] ?? tech.icon?.hex;
  if (!hex) return undefined;

  const luminance = (weight: number) => [0, 2, 4].reduce((total, offset, channel) => {
    const component = parseInt(hex.slice(offset, offset + 2), 16);
    const shade = [24, 35, 43][channel];
    const srgb = (component * weight + shade * (1 - weight)) / 255;
    const linear = srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
    return total + linear * [0.2126, 0.7152, 0.0722][channel];
  }, 0);
  const lightest = Math.max(luminance(0.92), luminance(0.85));
  const darkest = Math.min(luminance(0.92), luminance(0.85));
  const whiteContrast = 1.05 / (lightest + 0.05);
  const blackContrast = (darkest + 0.05) / 0.05;
  return { tint: `#${hex}`, ink: whiteContrast >= blackContrast ? "#fff" : "#000" };
}

const legends: Record<string, KeyLegend> = Object.fromEntries(
  technologies.map((tech) => [
    tech.code,
    {
      ...tech,
      brand: keycapBrand(tech),
      categoryLabel: categories[tech.category].label,
      hint: tech.code.replace(/^(Key|Digit)/, ""),
    },
  ]),
);

function readSoundPreference() {
  try {
    return window.localStorage.getItem(preferenceKey) === "on";
  } catch {
    return false;
  }
}

function useKeyAudio() {
  const audio = useRef<{ context: AudioContext; sample: AudioBuffer; output: GainNode } | null>(null);

  useEffect(() => () => {
    if (audio.current) void audio.current.context.close().catch(() => {});
    audio.current = null;
  }, []);

  const play = useCallback((code: string) => {
    if (!window.AudioContext) return;
    if (!audio.current) {
      const context = new AudioContext();
      const sample = context.createBuffer(1, Math.floor(context.sampleRate * 0.058), context.sampleRate);
      const samples = sample.getChannelData(0);
      for (let index = 0; index < samples.length; index++) {
        const time = index / context.sampleRate;
        const attack = Math.exp(-time * 155) * Math.sin(2 * Math.PI * 247 * time);
        const tick = (Math.random() * 2 - 1) * Math.exp(-time * 115);
        const releaseTime = Math.max(0, time - 0.018);
        const release = time > 0.018 ? Math.sin(2 * Math.PI * 520 * releaseTime) * Math.exp(-releaseTime * 260) : 0;
        samples[index] = 0.46 * tick + 0.32 * attack + 0.18 * release;
      }
      const output = context.createGain();
      output.gain.value = 0.28;
      output.connect(context.destination);
      audio.current = { context, sample, output };
    }

    const { context, sample, output } = audio.current;
    if (context.state === "suspended") void context.resume().catch(() => {});
    output.gain.value = 0.28;
    const key = context.createBufferSource();
    key.buffer = sample;
    key.playbackRate.value = code === "Space" ? 0.67 : code === "Enter" ? 0.78 : 0.93 + Math.random() * 0.15;
    key.connect(output);
    key.start();
  }, []);

  const mute = () => {
    if (audio.current) audio.current.output.gain.value = 0;
  };

  return { play, mute };
}

export function KeyboardSection() {
  const [active, setActive] = useState("F1");
  const [sound, setSound] = useState(readSoundPreference);
  const { play, mute } = useKeyAudio();
  const tech = technologyByCode.get(active)!;

  function changeSound(enabled: boolean) {
    setSound(enabled);
    try {
      window.localStorage.setItem(preferenceKey, enabled ? "on" : "off");
    } catch {
      // A browser can disable storage while allowing sound for the current visit.
    }
    if (enabled) play("Space");
    else mute();
  }

  return (
    <section id="tech-stack" className="page-section keyboard-section" aria-labelledby="keyboard-title">
      <div className="shell">
        <div className="section-label"><span /> Tech stack</div>
        <div className="section-heading keyboard-heading">
          <div>
            <h2 id="keyboard-title">The keyboard<span>.</span></h2>
            <p>Press a key or tap a keycap to explore the tools I build with.</p>
          </div>
          <MatteSoundToggle checked={sound} onChange={changeSound} title="Key sounds" onLabel="On" offLabel="Off" />
        </div>
        <KeyboardProvider
          onKeyPress={(code) => {
            if (sound) play(code);
            if (technologyByCode.has(code)) setActive(code);
          }}
          onPointerKeyPress={sound ? play : undefined}
        >
          <div className="keyboard-scroll" tabIndex={0} role="group" aria-label="Scrollable keyboard">
            <Keyboard legends={legends} selectedCode={active} onSelect={setActive} />
          </div>
        </KeyboardProvider>
        <p className="keyboard-hint">Swipe to see the full keyboard.</p>
        <div className="technology-detail" aria-live="polite">
          <span className="technology-code">{legends[active].hint}</span>
          <div>
            <p className="mono">{categories[tech.category].label} / {tech.kind}</p>
            <h3>{tech.name}</h3>
          </div>
          <p>{tech.description}</p>
        </div>
      </div>
    </section>
  );
}
