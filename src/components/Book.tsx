"use client";

import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { dishes } from "@/data";

const groups = ["Nigiri", "Rolls", "Plates", "Sweet"];
const list = (i: number) => dishes.filter((d) => d.group === groups[i]);

function Photos({ i }: { i: number }) {
  return (
    <div className="pg pg-left">
      <h3 className="chapter">{groups[i]}</h3>
      <ul className="photos">
        {list(i).map((d) => (
          <li key={d.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/dishes/${d.id}.jpg`} alt={d.name} width={400} height={400} />
            <span aria-hidden="true">{d.name}</span>
          </li>
        ))}
      </ul>
      <p className="folio">{i * 2 + 1}</p>
    </div>
  );
}

function Options({ i }: { i: number }) {
  return (
    <div className="pg pg-right">
      <ul className="entries">
        {list(i).map((d) => (
          <li key={d.id}>
            <p className="flex items-baseline gap-2 font-bold"><span>{d.name}</span><span aria-hidden="true" className="leader" /><span>${d.price}</span></p>
            <p className="text-sm">{d.text}</p>
            <p className="comes">With {d.has.join(", ").toLowerCase()}</p>
          </li>
        ))}
      </ul>
      <p className="folio folio-right">{i * 2 + 2}</p>
    </div>
  );
}

/* An open book: photos on the left page, options on the right. On wide screens the sheet turns over the spine. */
export default function Book() {
  const [page, setPage] = useState(0);
  const [to, setTo] = useState<number | null>(null);
  const [swing, setSwing] = useState("");
  const top = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const go = (n: number) => {
    if (to !== null || n === page || n < 0 || n >= groups.length) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && matchMedia("(min-width: 760px)").matches) return setTo(n);
    setSwing(still ? "" : n > page ? "swing-next" : "swing-prev");
    setPage(n);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) {
      if (lenis) { lenis.resize(); lenis.scrollTo(el, { offset: -12 }); }
      else el.scrollIntoView();
    }
  };
  const forward = to !== null && to > page;
  const back = to !== null && to < page;
  const shown = to ?? page;

  return (
    <section id="menu" className="wrap py-16">
      <h2 className="h2">The menu book</h2>
      <div ref={top} className="book">
        <div key={page} className={`spread ${swing}`}>
          <Photos i={back ? to! : page} />
          <Options i={forward ? to! : page} />
        </div>
        {to !== null && (
          <div className={`sheet ${forward ? "sheet-next" : "sheet-prev"}`} aria-hidden="true" onAnimationEnd={(e) => { if (e.target !== e.currentTarget) return; setSwing(""); setPage(to); setTo(null); }}>
            <div className="face">{forward ? <Options i={page} /> : <Photos i={page} />}</div>
            <div className="face face-back">{forward ? <Photos i={to} /> : <Options i={to} />}</div>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <button type="button" className="arrow" aria-label="Previous page" disabled={shown === 0} onClick={() => go(page - 1)}>&#8592;</button>
        <p aria-live="polite" className="min-w-32 text-center font-bold">{groups[shown]}, {shown + 1} of {groups.length}</p>
        <button type="button" className="arrow" aria-label="Next page" disabled={shown === groups.length - 1} onClick={() => go(page + 1)}>&#8594;</button>
      </div>
    </section>
  );
}