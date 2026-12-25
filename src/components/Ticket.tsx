"use client";

import { useRef, useState } from "react";
import styles from "./Ticket.module.css";

/** Pull this far, or flick this fast, and the paper gives. */
const RIP_DISTANCE = 120;
const RIP_VELOCITY = 0.9;

export function Ticket({ onRip }: { onRip: () => void }) {
  const paper = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ id: number; startY: number; lastY: number; lastTime: number; velocity: number } | null>(null);
  const [ripped, setRipped] = useState(false);

  function place(pull: number) {
    if (paper.current) paper.current.style.transform = pull ? `translateY(${pull}px) rotate(${pull * 0.05}deg)` : "";
  }

  function rip() {
    if (ripped) return;
    setRipped(true);
    drag.current = null;
    const from = paper.current?.style.transform || "translateY(0) rotate(0)";
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fall = paper.current?.animate(
      still
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { transform: from, opacity: 1 },
            { transform: "translateY(70svh) rotate(16deg)", opacity: 1 },
          ],
      { duration: still ? 200 : 480, easing: "cubic-bezier(0.4, 0, 0.9, 0.6)", fill: "forwards" },
    );
    if (fall) fall.onfinish = onRip;
    else onRip();
  }

  function onPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (drag.current || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.held = "";
    drag.current = {
      id: event.pointerId,
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: event.timeStamp,
      velocity: 0,
    };
  }

  function onPointerMove(event: React.PointerEvent) {
    const held = drag.current;
    if (!held || held.id !== event.pointerId) return;
    const elapsed = event.timeStamp - held.lastTime;
    if (elapsed > 0) held.velocity = (event.clientY - held.lastY) / elapsed;
    held.lastY = event.clientY;
    held.lastTime = event.timeStamp;
    const pull = Math.max(event.clientY - held.startY, 0);
    // The paper holds at first, then stretches toward the finger as it starts to go.
    place(pull * (0.25 + 0.35 * Math.min(pull / RIP_DISTANCE, 1)));
    if (pull > RIP_DISTANCE || (pull > 40 && held.velocity > RIP_VELOCITY)) rip();
  }

  function release() {
    delete paper.current?.dataset.held;
    if (!drag.current) return;
    drag.current = null;
    place(0);
  }

  return (
    <div className={styles.ticket}>
      <div className={styles.stub}>Driftway Lines</div>
      <button
        ref={paper}
        type="button"
        className={styles.paper}
        aria-label="Rip the ticket to Vesper Station, 25 minutes"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onClick={rip}
      >
        <span className={styles.route}>
          <span>
            <small>From</small>Bay 7
          </span>
          <span>
            <small>To</small>Vesper Station
          </span>
          <span>
            <small>Flight</small>25 min
          </span>
          <span>
            <small>Class</small>Quiet
          </span>
        </span>
        <span className={styles.stamp}>Admit one</span>
        <span className={styles.bars} />
        <span className={styles.pull}>Pull down to rip</span>
      </button>
    </div>
  );
}
