"use client";

import { useEffect, useRef } from "react";
import type { Dish } from "@/data";

/* A belt that moves on its own and can be swiped by hand. Three copies of the list make the loop endless both ways. */
export default function Belt({ list, reverse, paused, onTake }: { list: Dish[]; reverse?: boolean; paused: boolean; onTake: (d: Dish, from: HTMLElement) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const held = useRef(false); // finger or mouse on the belt
  const until = useRef(0); // wait a moment after a swipe before moving again
  const stop = useRef(paused);
  useEffect(() => { stop.current = paused; }, [paused]);

  useEffect(() => {
    const el = box.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const size = () => el.scrollWidth / 3;
    let pos = size(), set = pos, last = 0, frame = 0;
    el.scrollLeft = pos;
    const tick = (t: number) => {
      const dt = Math.min(t - (last || t), 50);
      last = t;
      if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft; // moved by hand
      const moving = !stop.current && !still.matches && !held.current && t > until.current && !el.matches(":has(:focus-visible)");
      if (moving) pos += (reverse ? -1 : 1) * dt * 0.035;
      const s = size();
      if (s !== set) { pos *= s / set; set = s; }
      const wrapped = pos < s * 0.5 ? pos + s : pos >= s * 1.5 ? pos - s : pos;
      if (moving || wrapped !== pos) { pos = wrapped; el.scrollLeft = pos; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const hold = () => { held.current = true; };
    const release = () => { if (held.current) { held.current = false; until.current = performance.now() + 2500; } };
    const wheel = () => { until.current = performance.now() + 2500; };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") held.current = true; };
    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", release);
    el.addEventListener("touchcancel", release);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", release);
    el.addEventListener("wheel", wheel, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", release);
      el.removeEventListener("wheel", wheel);
    };
  }, [reverse]);

  return (
    <div ref={box} className="belt-window">
      <div className="belt">
        {[0, 1, 2].map((copy) => (
          <ul key={copy} className={`belt-set ${copy !== 1 ? "belt-copy" : ""}`} aria-hidden={copy !== 1 ? true : undefined}>
            {list.map((d) => (
              <li key={d.id}>
                <button type="button" tabIndex={copy === 1 ? 0 : -1} onClick={(e) => onTake(d, e.currentTarget)} className="seat">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/dishes/${d.id}.jpg`} alt="" width={400} height={400} draggable={false} className="plate size-40 sm:size-36" />
                  <span className="tag"><span>{d.name}</span><b>${d.price}</b></span>
                  <span className="sr-only">. Add to your board</span>
                </button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}