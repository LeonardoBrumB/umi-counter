"use client";

import { FormEvent, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { dishes, type Dish } from "@/data";
import TimePicker from "@/components/TimePicker";
import Belt from "@/components/Belt";

const top = dishes.filter((_, i) => i % 2 === 0);
const bottom = dishes.filter((_, i) => i % 2 === 1);

const plate = (d: Dish, size: string) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/dishes/${d.id}.jpg`} alt="" width={400} height={400} className={`plate ${size}`} />
);

export default function Counter() {
  const [board, setBoard] = useState<Record<string, number>>({});
  const [focus, setFocus] = useState(dishes[0]);
  const [paused, setPaused] = useState(false);
  const [orders, setOrders] = useState<{ id: number; name: string; time: string; lines: string[]; total: number; at: number }[]>([]);
  const [asking, setAsking] = useState(0);
  const [now, setNow] = useState(0);
  const [ordered, setOrdered] = useState(false);
  const [toast, setToast] = useState<{ id: number; title: string; text: string } | null>(null);
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!ordered) return;
    const t = setTimeout(() => setOrdered(false), 5000);
    return () => clearTimeout(t);
  }, [ordered]);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);
  const lenis = useLenis();

  // re-check the 2 hour cancel window while the page stays open
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  // a time that already passed today means tomorrow
  const pickupAt = (label: string) => {
    const [, h, m, half] = label.match(/(\d+):(\d+) (am|pm)/)!;
    const at = new Date();
    at.setHours((Number(h) % 12) + (half === "pm" ? 12 : 0), Number(m), 0, 0);
    if (at.getTime() <= Date.now()) at.setDate(at.getDate() + 1);
    return at.getTime();
  };
  const day = (at: number) => (new Date(at).toDateString() === new Date().toDateString() ? "today" : "tomorrow");
  const cancel = (id: number) => {
    setOrders((list) => list.filter((o) => o.id !== id));
    setAsking(0);
    setToast({ id: Date.now(), title: "Order cancelled.", text: "Nothing will be prepared." });
  };

  const change = (id: string, by: number) => {
    setOrdered(false);
    setError("");
    setBoard((b) => {
      const n = (b[id] ?? 0) + by;
      const next = { ...b, [id]: n };
      if (n <= 0) delete next[id];
      return next;
    });
  };
  // a copy of the plate flies into the floating board button
  const fly = (from: HTMLElement) => {
    const img = from.querySelector("img"), to = document.querySelector(".float");
    if (!img || !to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), ghost = img.cloneNode() as HTMLImageElement;
    ghost.className = "ghost";
    Object.assign(ghost.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px" });
    document.body.appendChild(ghost);
    ghost.animate([{ transform: "none" }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.18) rotate(300deg)` }], { duration: 750, easing: "cubic-bezier(.5,-0.2,.3,1)" }).onfinish = () => ghost.remove();
  };
  const take = (d: Dish, from: HTMLElement) => { setFocus(d); change(d.id, 1); fly(from); };
  // open a dish from the board: the detail card shows it (on small screens the page moves to the card)
  const show = (d: Dish) => {
    setFocus(d);
    const card = document.getElementById("dish-info");
    if (!card || !matchMedia("(max-width: 1023px)").matches) return;
    if (lenis) { lenis.resize(); lenis.scrollTo(card, { offset: -16 }); }
    else card.scrollIntoView();
  };
  const items = dishes.filter((d) => board[d.id]);
  const count = items.reduce((s, d) => s + board[d.id], 0);
  const total = items.reduce((s, d) => s + d.price * board[d.id], 0);

  // placing an order moves the board into "Your orders" (demo only, kept until the page reloads)
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!count) return setError("Take a plate from the belt first.");
    if (!time) return setError("Choose a pickup time first.");
    const name = String(new FormData(e.currentTarget).get("name")).trim();
    const id = Date.now(), at = pickupAt(time);
    setNow(id);
    setOrders([{ id, at, name, time, total, lines: items.map((d) => `${board[d.id]} x ${d.name}`) }, ...orders]);
    setBoard({});
    setTime("");
    setError("");
    setOrdered(true);
    setToast({ id, title: "Order placed!", text: `Pickup ${day(at)} at ${time}.` });
  };

  return (
    <>
      <section aria-labelledby="belt-title" id="belt">
        <div className="wrap flex flex-wrap items-end justify-between gap-4 pb-4">
          <h2 id="belt-title" className="h2 !mb-0">Tap a plate to take it</h2>
          <button type="button" className="btn btn-line motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Start the belt" : "Stop the belt"}</button>
        </div>
        <div className="track"><Belt list={top} paused={paused} onTake={take} /><Belt list={bottom} reverse paused={paused} onTake={take} /></div>
      </section>

      <a href="#board" className={`float btn ${count ? "show" : ""}`} tabIndex={count ? 0 : -1} aria-hidden={!count}><span key={count} className="pop">{count}</span> on your board, ${total}</a>

      {toast && (
        <div key={toast.id} className="toast" role="status">
          <b>{toast.title}</b> {toast.text}
        </div>
      )}

      <section id="board" className="wrap grid gap-6 py-16 lg:grid-cols-[1.3fr_1fr]">
        <div className="grid content-start gap-6">
        <div className="board">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="h2 !mb-0">Your board</h2>
            <p aria-live="polite" className="font-bold">{count} {count === 1 ? "plate" : "plates"}, ${total}</p>
          </div>
          {items.length === 0 ? (
            <p className="mt-6">Your board is empty. Take a plate from the belt and it lands here.</p>
          ) : (
            <ul className="mt-6 grid gap-3">
              {items.map((d) => (
                <li key={d.id} className="row">
                  <button type="button" className="row-info" aria-pressed={focus.id === d.id} aria-controls="dish-info" onClick={() => show(d)}>
                    {plate(d, "size-14 pop")}
                    <span className="min-w-0 flex-1 font-bold">{d.name}<span className="block font-normal">${d.price * board[d.id]}</span></span>
                  </button>
                  <button type="button" className="step" onClick={() => change(d.id, -1)} aria-label={`Remove one ${d.name}`}>−</button>
                  <span className="w-6 text-center font-bold">{board[d.id]}</span>
                  <button type="button" className="step" onClick={() => change(d.id, 1)} aria-label={`Add one ${d.name}`}>+</button>
                </li>
              ))}
            </ul>
          )}
          {(
            <form onSubmit={send} className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
              <label className="grid gap-1 text-sm font-bold">Your name<input name="name" required={count > 0} className="field" autoComplete="name" /></label>
              <TimePicker value={time} onChange={(v) => { setTime(v); setError(""); setOrdered(false); }} />
              <button className={`btn btn-dark self-end ${ordered ? "ordered" : ""}`} aria-disabled={ordered}>{ordered ? "Ordered" : "Preview order"}</button>
              {error && <p role="alert" className="sm:col-span-3">{error}</p>}
            </form>
          )}
        </div>

          {orders.length > 0 && (
          <div className="orders">
            <h2 className="h2 !mb-0">Your orders</h2>
            <ul className="mt-4 grid gap-3">
              {orders.map((o) => (
                <li key={o.id} className="ticket">
                  <p className="font-bold">Pickup {day(o.at)} at {o.time}, for {o.name}</p>
                  <p>{o.lines.join(", ")}</p>
                  <p className="font-bold">${o.total}</p>
                  {o.at - now < 2 * 60 * 60 * 1000 ? (
                    <p className="mt-2 text-sm">Less than 2 hours to pickup, so this order can no longer be cancelled.</p>
                  ) : asking === o.id ? (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold">Cancel this order?</span>
                      <button type="button" className="btn" onClick={() => cancel(o.id)}>Yes, cancel</button>
                      <button type="button" className="btn btn-line" onClick={() => setAsking(0)}>Keep it</button>
                    </div>
                  ) : (
                    <button type="button" className="btn btn-line mt-3" onClick={() => { setNow(Date.now()); setAsking(o.id); }}>Cancel order</button>
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm">You can cancel up to 2 hours before pickup. Demo only: nothing is sent to a kitchen.</p>
          </div>
        )}
        </div>

        <article id="dish-info" className="spot" aria-live="polite">
          <div key={focus.id} className="turn mx-auto w-fit">{plate(focus, "size-56 sm:size-72")}</div>
          <h3 className="mt-6 text-3xl">{focus.name}</h3>
          <p className="mt-2">{focus.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{focus.has.map((h) => <li key={h} className="pill">{h}</li>)}</ul>
          <dl className="mt-5 grid gap-2">
            {focus.taste.map(([label, v]) => (
              <div key={label} className="flex items-center gap-3">
                <dt className="w-14 text-sm">{label}</dt>
                <dd className="m-0 flex gap-1.5"><span className="sr-only">{v} of 5</span>{[1, 2, 3, 4, 5].map((i) => <i key={i} aria-hidden className={`dot ${i <= v ? "on" : ""}`} />)}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="btn mt-6" onClick={() => change(focus.id, 1)}>Add to board, ${focus.price}</button>
          {items.length > 0 && <a className="btn btn-line mt-6 ml-3 lg:!hidden" href="#board">Back to your board</a>}
        </article>
      </section>
    </>
  );
}
