import { useEffect, useRef, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import { CpuArchitecture } from "./cpu-architecture";
import "./cpu-architecture.css";

const logs = [
  "Mounting portfolio",
  "Loading six pinned projects",
  "Preparing the interactive keyboard",
  "Portfolio ready",
];

const logInterval = 410;

export function Startup() {
  const [visible, setVisible] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [logCount, setLogCount] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!visible) return;
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();

    const timers = logs.slice(1).map((_, index) =>
      window.setTimeout(() => setLogCount(index + 2), (index + 1) * logInterval),
    );
    timers.push(window.setTimeout(() => {
      modal?.close();
      setVisible(false);
    }, logs.length * logInterval + 300));

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [visible]);

  if (!visible) return null;

  function skipIntro() {
    dialog.current?.close();
    setVisible(false);
    document.getElementById("portfolio-start")?.focus({ preventScroll: true });
  }

  return (
    <dialog ref={dialog} className="startup" aria-labelledby="startup-title"
      onCancel={(event) => {
        event.preventDefault();
        skipIntro();
      }}>
      <div className="startup-window">
        <div className="startup-bar">
          <span className="mono"><Terminal size={15} aria-hidden /> Swastik Jha</span>
          <button onClick={skipIntro} type="button">Skip intro <ArrowRight size={15} aria-hidden /></button>
        </div>
        <div className="startup-board">
          <CpuArchitecture text="SJ" className="startup-chip" />
        </div>
        <div className="startup-console">
          <h2 id="startup-title">Starting portfolio</h2>
          <ol className="startup-log" role="log" aria-label="Portfolio startup log">
            {logs.slice(0, logCount).map((log, index) => (
              <li key={log}><span aria-hidden>{index + 1 === logs.length ? "✓" : "›"}</span>{log}</li>
            ))}
          </ol>
          <progress aria-label="Startup progress" value={logCount} max={logs.length} />
        </div>
      </div>
    </dialog>
  );
}
