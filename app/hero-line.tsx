"use client";

import { useEffect, useState } from "react";

const phrases = [
  "“can we even build that?”",
  "“apparently agents have wallets now”",
  "“hear me out: what if we had an MCP server”",
  "“this should probably be open source”",
  "“this feels like it wants to be decentralized”",
];

export function HeroLine() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const syncTimer = () => {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(() => {
          setIndex((current) => (current + 1) % phrases.length);
        }, 3000);
      }
    };

    syncTimer();
    motion.addEventListener("change", syncTimer);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", syncTimer);
    };
  }, []);

  return (
    <p className="mt-12 grid max-w-lg text-xl leading-snug font-semibold text-pretty sm:mt-14 sm:text-2xl">
      <span className="sr-only">I take {phrases[0]} to production.</span>
      {/* Reserve room for each line so wrapping never shifts the hero. */}
      {phrases.map((phrase) => (
        <span key={phrase} className="invisible col-start-1 row-start-1" aria-hidden="true">
          I take <em>{phrase}</em> to production.
        </span>
      ))}
      <span className="col-start-1 row-start-1" aria-hidden="true">
        I take <em key={index} className="hero-phrase text-indigo-300">{phrases[index]}</em> to production.
      </span>
    </p>
  );
}
