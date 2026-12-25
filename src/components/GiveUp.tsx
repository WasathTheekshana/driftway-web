"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./GiveUp.module.css";

const PLANNED = 25;

function outcome(minutes: number) {
  if (minutes === 0)
    return { title: "In the first 10 seconds?", text: "That's a change of mind. Cancel the departure and nothing is logged." };
  if (minutes === PLANNED)
    return { title: "You made it.", text: "The Kestrel lands at Vesper Station and you're paid 25 coins, one for every minute." };
  return {
    title: `${minutes} ${minutes === 1 ? "minute" : "minutes"} in?`,
    text: "Wrecked. No coins, and the wreck sits in your shipyard next to the ships you brought home.",
  };
}

export function GiveUp() {
  const [minutes, setMinutes] = useState(14);
  const { title, text } = outcome(minutes);
  const safe = minutes === 0 || minutes === PLANNED;

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <h2>Where do you give up?</h2>
        <p className={styles.result} aria-hidden="true">
          <strong>{title}</strong> {text}
        </p>
      </div>

      <div className={styles.stage} style={{ "--at": minutes / PLANNED } as React.CSSProperties}>
        <div className={styles.craft} data-safe={safe}>
          <Image src="/ships/kestrel.svg" alt="" width={152} height={80} unoptimized />
          <Image src="/wrecks/kestrel.svg" alt="" width={200} height={104} unoptimized />
        </div>
        <input
          type="range"
          min={0}
          max={PLANNED}
          value={minutes}
          onChange={(event) => setMinutes(Number(event.target.value))}
          aria-label="Minutes into a 25 minute flight when you stop"
          aria-valuetext={`${title} ${text}`}
        />
        <div className={styles.ends} aria-hidden="true">
          <span>Bay 7</span>
          <span>Drag along the route</span>
          <span>25 min</span>
        </div>
      </div>
    </section>
  );
}
