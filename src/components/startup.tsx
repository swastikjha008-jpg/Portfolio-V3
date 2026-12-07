import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CpuArchitecture } from "./cpu-architecture";
import "./cpu-architecture.css";

const logs = [
  "Mounting portfolio",
  "Loading six pinned projects",
  "Preparing the interactive keyboard",
  "Portfolio ready",
];

const logInterval = 410;
const exitDelay = (logs.length - 1) * logInterval + 330;
const fadeDuration = 360;

export function Startup() {
  const [visible, setVisible] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [exiting, setExiting] = useState(false);
  const [logCount, setLogCount] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!visible) return;
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();

    const timers = logs.slice(1).map((_, index) =>
      window.setTimeout(() => setLogCount(index + 2), (index + 1) * logInterval),
    );
    timers.push(window.setTimeout(() => setExiting(true), exitDelay));
    timers.push(window.setTimeout(() => {
      modal?.close();
      setVisible(false);
    }, exitDelay + fadeDuration));

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [visible]);

  if (!visible) return null;

  function skipIntro() {
    dialog.current?.close();
    setVisible(false);
    document.getElementById("portfolio-start")?.focus({ preventScroll: true });
  }

  return (
    <dialog ref={dialog} className="startup" aria-labelledby="startup-title" data-exiting={exiting || undefined}
      onCancel={(event) => {
        event.preventDefault();
        skipIntro();
      }}>
      <button className="startup-skip" onClick={skipIntro} type="button">
        Skip intro <ArrowRight size={15} aria-hidden />
      </button>
      <div className="startup-content">
        <div className="startup-board">
          <CpuArchitecture text="SJ" className="startup-chip" />
        </div>
        <div className="startup-terminal">
          <h2 id="startup-title" className="sr-only">Starting portfolio</h2>
          <ol className="startup-log" role="log" aria-label="Portfolio startup log">
            {logs.slice(0, logCount).map((log, index) => (
              <li key={log}>
                <span className="startup-index" aria-hidden="true">[{String(index + 1).padStart(2, "0")}]</span>
                <span>{log}</span>
              </li>
            ))}
          </ol>
          {logCount < logs.length && (
            <div className="startup-prompt" aria-hidden="true">
              <span className="startup-index">[{String(logCount + 1).padStart(2, "0")}]</span>
              <span className="startup-cursor" />
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
