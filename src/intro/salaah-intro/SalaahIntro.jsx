import { useEffect, useRef } from "react";
import "./salaah-art.js";
import "./salaah-intro.js";

// <SalaahIntro onDone={() => setReady(true)} />
export default function SalaahIntro({ onDone, ...options }) {
  const done = useRef(onDone);
  const opts = useRef(options);
  done.current = onDone;
  opts.current = options;
  useEffect(() => window.SalaahIntro.play({ ...opts.current, onDone: () => done.current?.() }), []);
  return null;
}
