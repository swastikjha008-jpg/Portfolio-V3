"use client";

import * as React from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";
import {
  IconArrowBarToRight,
  IconArrowBigUp,
  IconArrowBigUpLine,
  IconBackspace,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconCommand,
  IconCornerDownLeft,
  IconOption,
  IconPower,
  IconWorld,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Context: physical key press + release tracking                             */
/* -------------------------------------------------------------------------- */

type KeyboardContextValue = {
  /** KeyboardEvent.code values that are currently held down. */
  pressed: ReadonlySet<string>;
  onPointerKeyPress?: (code: string) => void;
};

const KeyboardContext = React.createContext<KeyboardContextValue | null>(null);

export function useKeyboard(): KeyboardContextValue {
  const ctx = React.useContext(KeyboardContext);
  if (!ctx) throw new Error("useKeyboard must be used inside <KeyboardProvider>");
  return ctx;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

type KeyboardProviderProps = {
  children: React.ReactNode;
  /** Fired for plain physical key presses (no ctrl / meta / alt held). */
  onKeyPress?: (code: string) => void;
  onPointerKeyPress?: (code: string) => void;
};

/**
 * Tracks the physical keyboard so the on-screen keys can mirror it.
 * It never calls preventDefault and ignores events that originate in form
 * fields, so normal typing and browser shortcuts keep working everywhere.
 */
export function KeyboardProvider({ children, onKeyPress, onPointerKeyPress }: KeyboardProviderProps) {
  const [pressed, setPressed] = React.useState<ReadonlySet<string>>(() => new Set());
  const onKeyPressRef = React.useRef(onKeyPress);

  React.useEffect(() => {
    onKeyPressRef.current = onKeyPress;
  }, [onKeyPress]);

  React.useEffect(() => {
    const timers = new Set<number>();

    const release = (code: string) =>
      setPressed((prev) => {
        if (!prev.has(code)) return prev;
        const next = new Set(prev);
        next.delete(code);
        return next;
      });

    const releaseAll = () => setPressed((prev) => (prev.size ? new Set() : prev));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || !event.code || isEditableTarget(event.target)) return;
      const code = event.code;

      setPressed((prev) => (prev.has(code) ? prev : new Set(prev).add(code)));

      const activatingButton =
        (code === "Enter" || code === "Space") &&
        event.target instanceof HTMLElement && Boolean(event.target.closest("button, a, [role=switch]"));
      if (!activatingButton && !event.ctrlKey && !event.metaKey && !event.altKey) {
        onKeyPressRef.current?.(code);
      }

      // macOS swallows keyup for keys pressed while Command is held.
      if (event.metaKey && !code.startsWith("Meta")) {
        const id = window.setTimeout(() => {
          timers.delete(id);
          release(code);
        }, 140);
        timers.add(id);
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      if (event.code.startsWith("Meta")) releaseAll();
      else release(event.code);
    };

    const onVisibility = () => {
      if (document.hidden) releaseAll();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", releaseAll);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", releaseAll);
      document.removeEventListener("visibilitychange", onVisibility);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const value = React.useMemo(() => ({ pressed, onPointerKeyPress }), [pressed, onPointerKeyPress]);
  return (
    <KeyboardContext.Provider value={value}>
      <LazyMotion features={domAnimation}>{children}</LazyMotion>
    </KeyboardContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*  Keycap materials                                                           */
/* -------------------------------------------------------------------------- */

export type KeyCategory = "frontend" | "backend" | "ai" | "web3" | "infrastructure";
type Material = KeyCategory | "plain" | "modifier";

type Palette = { top: string; bottom: string; side: string; text: string; hint: string };

const palettes: Record<Material, Palette> = {
  plain: { top: "#f3f1eb", bottom: "#e4e1d8", side: "#b9b5a9", text: "#2b2a27", hint: "#8a867b" },
  modifier: { top: "#e4e1d8", bottom: "#d2cfc4", side: "#a5a195", text: "#35342f", hint: "#7d796e" },
  frontend: { top: "#e8eeff", bottom: "#d0dcfb", side: "#9db0e6", text: "#1b3680", hint: "#5f74b8" },
  backend: { top: "#4b4c51", bottom: "#393a3e", side: "#1c1d20", text: "#f2f1ee", hint: "#9a9ba1" },
  ai: { top: "#efe7fc", bottom: "#dccdf5", side: "#b1a0da", text: "#46268a", hint: "#8268c0" },
  web3: { top: "#d8dbf9", bottom: "#c0c5f0", side: "#8f96d6", text: "#292d78", hint: "#5b62b4" },
  infrastructure: { top: "#e0eee1", bottom: "#c8ddcb", side: "#95b49b", text: "#1c4a2c", hint: "#5b8a68" },
};

export const categorySwatches: Record<KeyCategory, string> = {
  frontend: palettes.frontend.bottom,
  backend: palettes.backend.top,
  ai: palettes.ai.bottom,
  web3: palettes.web3.bottom,
  infrastructure: palettes.infrastructure.bottom,
};

const DEPTH = 4; // px of visible keycap side
const TRAVEL = 3; // px the cap travels when pressed

const raised = (side: string) =>
  `inset 0 1px 0 var(--key-shine, rgba(255,255,255,0.7)), inset 0 -2px 3px rgba(0,0,0,0.1), 0 ${DEPTH}px 0 ${side}, 0 ${DEPTH + 4}px 9px rgba(0,0,0,0.45)`;
const sunk = (side: string) =>
  `inset 0 1px 0 var(--key-shine, rgba(255,255,255,0.45)), inset 0 -2px 3px rgba(0,0,0,0.14), 0 ${DEPTH - TRAVEL}px 0 ${side}, 0 ${DEPTH - TRAVEL + 2}px 4px rgba(0,0,0,0.45)`;

/* -------------------------------------------------------------------------- */
/*  Key + ModifierKey                                                          */
/* -------------------------------------------------------------------------- */

export type KeyLegend = {
  name: string;
  legend: string;
  category: KeyCategory;
  categoryLabel: string;
  kind: string;
  hint: string;
  icon?: { path: string };
  brand?: { tint: string; ink: string };
};

type KeyProps = {
  code: string;
  /** Width in grid columns (60 columns = 15 keys). */
  span: number;
  /** First grid column (0-based); used to keep tooltips inside the board. */
  start: number;
  /** Plain printed label for keys that are not technologies. */
  label?: React.ReactNode;
  legend?: KeyLegend;
  material?: "plain" | "modifier";
  selected?: boolean;
  onSelect?: (code: string) => void;
  className?: string;
  style?: React.CSSProperties;
  /** Alignment of the printed label inside the cap. */
  align?: "center" | "bottom-left" | "bottom-right";
  /** Tooltip anchors to the cap; override for keys at either edge. */
  children?: React.ReactNode;
};

const capRadius = "0.7cqw";

export function Key({
  code,
  span,
  start,
  label,
  legend,
  material = "plain",
  selected = false,
  onSelect,
  className,
  style,
  align = "center",
  children,
}: KeyProps) {
  const { pressed, onPointerKeyPress } = useKeyboard();
  const reduceMotion = useReducedMotion();
  const [pointerDown, setPointerDown] = React.useState(false);
  const [flash, setFlash] = React.useState(false);
  const flashTimer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => () => window.clearTimeout(flashTimer.current), []);

  const isTech = Boolean(legend);
  const keyMaterial = legend?.category ?? material;
  const palette = palettes[keyMaterial];
  const side = `var(--key-side, ${palette.side})`;
  const down = pressed.has(code) || pointerDown || flash;

  const capProps = {
    "data-code": code,
    "data-pressed": down ? "true" : "false",
    onPointerDown: (event: React.PointerEvent) => {
      if (event.button !== 0) return;
      setPointerDown(true);
      onPointerKeyPress?.(code);
    },
    onPointerUp: () => setPointerDown(false),
    onPointerLeave: () => setPointerDown(false),
    onPointerCancel: () => setPointerDown(false),
    animate: {
      y: down ? TRAVEL : 0,
      boxShadow: down ? sunk(side) : raised(side),
    },
    transition: reduceMotion
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 820, damping: 34, mass: 0.55 },
    style: {
      background: `linear-gradient(180deg, var(--key-top, ${palette.top}), var(--key-bottom, ${palette.bottom}))`,
      color: `var(--key-text, ${palette.text})`,
      borderRadius: capRadius,
    },
  };

  const faceClass = cn(
    "relative block h-full w-full select-none overflow-hidden touch-manipulation",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--keyboard-selection,#9db3ff)]",
  );

  const face = legend ? (
    <TechFace legend={legend} palette={palette} />
  ) : (
    <PlainFace label={label} align={align} palette={palette}>
      {children}
    </PlainFace>
  );

  const tooltipSide =
    start < 10 ? "left-0" : start + span > 50 ? "right-0" : "left-1/2 -translate-x-1/2";

  return (
    <div
      className={cn("group/key relative hover:z-20 focus-within:z-20", className)}
      data-key-material={keyMaterial}
      data-branded-key={legend?.brand ? "" : undefined}
      style={{
        gridColumn: `span ${span} / span ${span}`,
        "--key-brand-tint": legend?.brand?.tint,
        "--key-brand-ink": legend?.brand?.ink,
        ...style,
      } as React.CSSProperties}
    >
      {isTech && legend ? (
        <>
          <m.button
            type="button"
            aria-label={`${legend.name}, ${legend.categoryLabel}`}
            aria-pressed={selected}
            className={faceClass}
            onClick={(event) => {
              onSelect?.(code);
              // Keyboard activation (Enter / Space) has no pointer press, so flash the cap.
              if (event.detail === 0) {
                onPointerKeyPress?.(code);
                setFlash(true);
                window.clearTimeout(flashTimer.current);
                flashTimer.current = window.setTimeout(() => setFlash(false), 150);
              }
            }}
            {...capProps}
          >
            {face}
          </m.button>
          {selected && (
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-[3px] ring-2 ring-[var(--keyboard-selection,#9db3ff)]"
              style={{ borderRadius: `calc(${capRadius} + 3px)` }}
            />
          )}
          <span
            role="presentation"
            className={cn(
              "pointer-events-none absolute bottom-full z-30 mb-3 hidden whitespace-nowrap rounded-md bg-[#f7f6f2] px-2.5 py-1.5 text-[12px] leading-none font-medium text-[#171717] opacity-0 shadow-lg transition-opacity duration-150 md:block",
              "group-hover/key:opacity-100 group-focus-within/key:opacity-100",
              tooltipSide,
            )}
          >
            {legend.name}
            <span className="ml-1.5 text-[#6f6f6f]">{legend.categoryLabel}</span>
          </span>
        </>
      ) : (
        <m.div aria-hidden className={faceClass} {...capProps}>
          {face}
        </m.div>
      )}
    </div>
  );
}

function TechFace({ legend, palette }: { legend: KeyLegend; palette: Palette }) {
  return (
    <span className="flex h-full w-full flex-col items-center justify-center gap-[0.25cqw] px-[0.3cqw] pt-[0.35cqw]">
      <span
        aria-hidden
        className="absolute top-[7%] left-[9%] font-mono leading-none"
        style={{ color: `var(--key-hint, ${palette.hint})`, fontSize: "clamp(5px, 0.68cqw, 8px)" }}
      >
        {legend.hint}
      </span>
      {legend.icon && (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="currentColor"
          className="shrink-0"
          style={{ width: "clamp(10px, 1.55cqw, 20px)", height: "clamp(10px, 1.55cqw, 20px)" }}
        >
          <path d={legend.icon.path} />
        </svg>
      )}
      <span
        className="max-w-full truncate font-semibold tracking-tight"
        style={{
          fontSize: legend.icon
            ? "clamp(6px, 0.92cqw, 11px)"
            : legend.legend.length >= 8
              ? "clamp(6px, 0.9cqw, 11px)"
              : "clamp(7px, 1.12cqw, 13px)",
          lineHeight: 1.1,
        }}
      >
        {legend.legend}
      </span>
    </span>
  );
}

function PlainFace({
  label,
  align,
  palette,
  children,
}: {
  label?: React.ReactNode;
  align: "center" | "bottom-left" | "bottom-right";
  palette: Palette;
  children?: React.ReactNode;
}) {
  const place =
    align === "center"
      ? "items-center justify-center"
      : align === "bottom-left"
        ? "items-end justify-start"
        : "items-end justify-end";
  return (
    <span
      className={cn("flex h-full w-full flex-col p-[0.55cqw]", place)}
      style={{ fontSize: "clamp(7px, 1.05cqw, 13px)", color: `var(--key-text, ${palette.text})` }}
    >
      {children}
      {label !== undefined && (
        <span className="font-display leading-none font-medium tracking-tight opacity-80">
          {label}
        </span>
      )}
    </span>
  );
}

const iconSize = { width: "clamp(8px, 1.15cqw, 15px)", height: "clamp(8px, 1.15cqw, 15px)" };

/** A modifier or system key: darker cap with an icon and a small caption. */
export function ModifierKey({
  icon,
  caption,
  align = "bottom-left",
  ...rest
}: Omit<KeyProps, "material" | "label" | "legend" | "children"> & {
  icon?: React.ReactNode;
  caption?: string;
}) {
  return (
    <Key {...rest} material="modifier" align={align}>
      <span
        className={cn(
          "flex w-full flex-col gap-[0.2cqw]",
          align === "bottom-right" ? "items-end" : "items-start",
        )}
      >
        {icon}
        {caption && (
          <span className="leading-none opacity-80" style={{ fontSize: "clamp(5.5px, 0.8cqw, 10px)" }}>
            {caption}
          </span>
        )}
      </span>
    </Key>
  );
}

/* -------------------------------------------------------------------------- */
/*  Layout: full Mac-style ANSI board on a 60-column grid (1u = 4 columns)     */
/* -------------------------------------------------------------------------- */

type Spec = {
  code: string;
  span: number;
  label?: string;
  modifier?: { caption?: string; icon?: React.ReactNode; align?: "bottom-left" | "bottom-right" };
};

const ic = (Icon: React.ComponentType<{ style?: React.CSSProperties; stroke?: number }>) => (
  <Icon style={iconSize} stroke={1.8} />
);

const letters = (codes: string[], labels: string[]): Spec[] =>
  codes.map((code, i) => ({ code, span: 4, label: labels[i] }));

const fnRow: Spec[] = [
  { code: "Escape", span: 6, modifier: { caption: "esc" } },
  ...Array.from({ length: 12 }, (_, i) => ({ code: `F${i + 1}`, span: 4, label: `F${i + 1}` })),
  { code: "Power", span: 6, modifier: { icon: ic(IconPower), align: "bottom-right" as const } },
];

const numberRow: Spec[] = [
  { code: "Backquote", span: 4, label: "`" },
  ...Array.from({ length: 10 }, (_, i) => ({
    code: `Digit${(i + 1) % 10}`,
    span: 4,
    label: String((i + 1) % 10),
  })),
  { code: "Minus", span: 4, label: "-" },
  { code: "Equal", span: 4, label: "=" },
  { code: "Backspace", span: 8, modifier: { icon: ic(IconBackspace), caption: "delete", align: "bottom-right" } },
];

const topRow: Spec[] = [
  { code: "Tab", span: 6, modifier: { icon: ic(IconArrowBarToRight), caption: "tab" } },
  ...letters(
    ["KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "BracketLeft", "BracketRight"],
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]"],
  ),
  { code: "Backslash", span: 6, label: "\\" },
];

const homeRow: Spec[] = [
  { code: "CapsLock", span: 7, modifier: { icon: ic(IconArrowBigUpLine), caption: "caps lock" } },
  ...letters(
    ["KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon", "Quote"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'"],
  ),
  { code: "Enter", span: 9, modifier: { icon: ic(IconCornerDownLeft), caption: "return", align: "bottom-right" } },
];

const bottomLetterRow: Spec[] = [
  { code: "ShiftLeft", span: 9, modifier: { icon: ic(IconArrowBigUp), caption: "shift" } },
  ...letters(
    ["KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash"],
    ["Z", "X", "C", "V", "B", "N", "M", ",", ".", "/"],
  ),
  { code: "ShiftRight", span: 11, modifier: { icon: ic(IconArrowBigUp), caption: "shift", align: "bottom-right" } },
];

const spaceRow: Spec[] = [
  { code: "Fn", span: 4, modifier: { icon: ic(IconWorld), caption: "fn" } },
  { code: "ControlLeft", span: 4, modifier: { caption: "control" } },
  { code: "AltLeft", span: 4, modifier: { icon: ic(IconOption), caption: "option" } },
  { code: "MetaLeft", span: 5, modifier: { icon: ic(IconCommand), caption: "command" } },
  { code: "Space", span: 22 },
  { code: "MetaRight", span: 5, modifier: { icon: ic(IconCommand), caption: "command", align: "bottom-right" } },
  { code: "AltRight", span: 4, modifier: { icon: ic(IconOption), caption: "option", align: "bottom-right" } },
];

const arrows: { code: string; col: number; row: number; icon: React.ReactNode }[] = [
  { code: "ArrowLeft", col: 1, row: 2, icon: ic(IconChevronLeft) },
  { code: "ArrowUp", col: 2, row: 1, icon: ic(IconChevronUp) },
  { code: "ArrowDown", col: 2, row: 2, icon: ic(IconChevronDown) },
  { code: "ArrowRight", col: 3, row: 2, icon: ic(IconChevronRight) },
];

/* -------------------------------------------------------------------------- */
/*  Keyboard                                                                   */
/* -------------------------------------------------------------------------- */

export type KeyboardProps = {
  /** Technology legends keyed by KeyboardEvent.code. */
  legends: Record<string, KeyLegend | undefined>;
  selectedCode?: string | null;
  onSelect?: (code: string) => void;
  className?: string;
};

const GAP = "0.6cqw";

export function Keyboard({ legends, selectedCode, onSelect, className }: KeyboardProps) {
  const renderRow = (specs: Spec[], height: string, extra?: React.ReactNode) => {
    let cursor = 0;
    return (
      <div
        className="grid"
        style={{ gridTemplateColumns: "repeat(60, minmax(0, 1fr))", columnGap: GAP, height }}
      >
        {specs.map((spec) => {
          const start = cursor;
          cursor += spec.span;
          const legend = legends[spec.code];
          const common = {
            code: spec.code,
            span: spec.span,
            start,
            selected: selectedCode === spec.code,
            onSelect,
          };
          if (legend) return <Key key={spec.code} {...common} legend={legend} />;
          if (spec.modifier) {
            return (
              <ModifierKey
                key={spec.code}
                {...common}
                icon={spec.modifier.icon}
                caption={spec.modifier.caption}
                align={spec.modifier.align}
              />
            );
          }
          return <Key key={spec.code} {...common} label={spec.label} />;
        })}
        {extra}
      </div>
    );
  };

  return (
    <div
      role="group"
      aria-label="Interactive keyboard of the technologies I use"
      className={cn("w-full min-w-[735px]", className)}
      style={{ containerType: "inline-size" }}
    >
      <div
        style={{
          padding: "1.6cqw",
          borderRadius: "1.7cqw",
          background: "linear-gradient(180deg, #2a2a2e 0%, #1b1b1e 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.14), 0 2px 0 #0b0b0d, 0 22px 32px -22px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.45)",
        }}
      >
        <div
          className="flex flex-col"
          style={{
            gap: GAP,
            padding: "1cqw",
            borderRadius: "1cqw",
            background: "#0f0f11",
            boxShadow: "inset 0 2px 8px rgba(0,0,0,0.7)",
          }}
        >
          {renderRow(fnRow, "4.4cqw")}
          {renderRow(numberRow, "5.84cqw")}
          {renderRow(topRow, "5.84cqw")}
          {renderRow(homeRow, "5.84cqw")}
          {renderRow(bottomLetterRow, "5.84cqw")}
          {renderRow(
            spaceRow,
            "5.84cqw",
            <div
              className="grid items-end"
              style={{
                gridColumn: "span 12 / span 12",
                gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                gridTemplateRows: "repeat(2, minmax(0, 1fr))",
                columnGap: GAP,
                rowGap: "0.5cqw",
                height: "100%",
              }}
            >
              {arrows.map((arrow) => (
                <div key={arrow.code} style={{ gridColumn: arrow.col, gridRow: arrow.row, height: "100%" }}>
                  <ArrowKey
                    code={arrow.code}
                    icon={arrow.icon}
                    start={48 + (arrow.col - 1) * 4}
                  />
                </div>
              ))}
            </div>,
          )}
        </div>
      </div>
    </div>
  );
}

function ArrowKey({ code, icon, start }: { code: string; icon: React.ReactNode; start: number }) {
  return (
    <Key
      code={code}
      span={1}
      start={start}
      material="modifier"
      className="h-full"
      style={{ gridColumn: "auto" }}
    >
      <span className="flex h-full w-full items-center justify-center">{icon}</span>
    </Key>
  );
}
