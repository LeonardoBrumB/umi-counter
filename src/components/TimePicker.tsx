"use client";
import { useEffect, useRef, useState } from "react";

// pickup slots every 30 minutes, 11:30 am to 10 pm
const label = (min: number) => `${((Math.floor(min / 60) + 11) % 12) + 1}:${String(min % 60).padStart(2, "0")} ${min < 720 ? "am" : "pm"}`;
const slots = Array.from({ length: 22 }, (_, i) => 690 + i * 30);
const groups: [string, number[]][] = [
  ["Lunch", slots.filter((m) => m < 900)],
  ["Afternoon", slots.filter((m) => m >= 900 && m < 1080)],
  ["Dinner", slots.filter((m) => m >= 1080)],
];

export default function TimePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  // the panel stays mounted while it animates out
  const [phase, setPhase] = useState<"closed" | "open" | "closing">("closed");
  const open = phase === "open";
  const close = () => setPhase((p) => (p !== "open" ? p : matchMedia("(prefers-reduced-motion: reduce)").matches ? "closed" : "closing"));
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current!.contains(e.target as Node)) close(); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { close(); toggle.current!.focus(); } };
    addEventListener("pointerdown", outside);
    addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", outside); removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <div ref={root} className="time grid gap-1 text-sm font-bold">
      <span id="time-label">Pickup time</span>
      <button ref={toggle} type="button" className="field time-toggle" aria-expanded={open} aria-controls="time-panel" aria-describedby="time-label" onClick={() => (open ? close() : setPhase("open"))}>
        <span>{value || "Choose a time"}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>
      </button>
      {phase !== "closed" && (
        <div id="time-panel" onAnimationEnd={(e) => { if (e.target === e.currentTarget && phase === "closing") setPhase("closed"); }} className={`time-panel ${phase === "closing" ? "closing" : ""}`} role="group" aria-label="Pickup time" data-lenis-prevent>
          {groups.map(([name, list]) => (
            <div key={name}>
              <p className="time-group">{name}</p>
              <div className="time-grid">
                {list.map((m) => (
                  <button key={m} type="button" className="slot" aria-pressed={value === label(m)} onClick={() => { onChange(label(m)); close(); toggle.current!.focus(); }}>{label(m)}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
