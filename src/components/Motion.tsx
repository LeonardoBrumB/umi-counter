"use client";
import { useEffect } from "react";
import { ReactLenis } from "lenis/react";

// smooth scroll + one-time reveal of [data-reveal] + header that hides on scroll down
export default function Motion() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    let last = 0;
    const onScroll = () => {
      const h = document.querySelector("header"), y = window.scrollY;
      if (h) h.toggleAttribute("data-hidden", y > last && y > 90 && !h.contains(document.activeElement));
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);
  return <ReactLenis root options={{ lerp: 0.1, anchors: true }} />;
}
