"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Ticket } from "./Ticket";
import styles from "./DepartureHero.module.css";

type Phase = "boarding" | "flying" | "landed";

const FLIGHT_MINUTES = 25;
const FLIGHT_MS = 7000;

function clock(seconds: number) {
  const whole = Math.ceil(seconds);
  return `${String(Math.floor(whole / 60)).padStart(2, "0")}:${String(whole % 60).padStart(2, "0")}`;
}

export function DepartureHero() {
  const [phase, setPhase] = useState<Phase>("boarding");
  const readout = useRef<HTMLSpanElement>(null);
  const route = useRef<HTMLSpanElement>(null);

  // The clock writes straight to the page: a 25-minute countdown in seven seconds is
  // too many frames to send through React.
  useEffect(() => {
    if (phase !== "flying") return;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min((now - start) / FLIGHT_MS, 1);
      if (readout.current) readout.current.textContent = clock((1 - progress) * FLIGHT_MINUTES * 60);
      if (route.current) route.current.style.transform = `scaleX(${progress})`;
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setPhase("landed");
    });
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  return (
    <section className={styles.hero} data-phase={phase}>
      <div className={styles.dusk} aria-hidden="true" />
      <div className={styles.night} aria-hidden="true">
        <span className={styles.streaks} />
      </div>

      <div className={styles.words}>
        <h1>A focus timer you have to fly</h1>
        <p>
          Pick a place, rip the ticket and put the phone down. Finish and the ship lands. Turn back early and you
          lose it.
        </p>
      </div>

      <div className={styles.slot}>
        {phase === "boarding" ? (
          <Ticket onRip={() => setPhase("flying")} />
        ) : (
          <div className={styles.console}>
            <div className={styles.screen}>
              <span>{phase === "flying" ? "Vesper Station" : "Landed. 25 coins paid."}</span>
              <span ref={readout} className={styles.clock} aria-hidden="true">
                25:00
              </span>
              <span className={styles.track}>
                <span ref={route} />
              </span>
            </div>
            <button className="key" disabled={phase === "flying"} onClick={() => setPhase("boarding")}>
              {phase === "flying" ? "Phone down" : "Print another ticket"}
            </button>
          </div>
        )}
        <span className="srOnly" role="status">
          {phase === "flying" && "Departed for Vesper Station."}
          {phase === "landed" && "Landed at Vesper Station. 25 coins paid."}
        </span>
      </div>

      <svg className={styles.vesper} viewBox="0 0 400 300" aria-hidden="true">
        <path d="M40 176a160 34 0 0 1 320-40" fill="none" stroke="#0e1220" strokeWidth="26" />
        <path d="M40 176a160 34 0 0 1 320-40" fill="none" stroke="#e6e0b5" strokeWidth="17" />
        <circle cx="200" cy="156" r="104" fill="#e07b39" stroke="#0e1220" strokeWidth="5" />
        <path d="M100 128q100 34 202 6l-6-18q-98 24-186-6z" fill="#f0b44e" />
        <path d="M98 176a104 104 0 0 0 198 20q-110 26-198-20z" fill="#a84a55" />
        <path d="M40 176c0 36 320 10 320-40" fill="none" stroke="#0e1220" strokeWidth="26" />
        <path d="M40 176c0 36 320 10 320-40" fill="none" stroke="#e6e0b5" strokeWidth="17" />
      </svg>

      <div className={styles.ground} aria-hidden="true">
        <span className={styles.lamps} />
      </div>

      <div className={styles.ship}>
        <div className={styles.shake}>
          <span className={styles.flames} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <Image
            src="/ships/grandtour.svg"
            alt="The Grand Tour, a cream and red star liner"
            width={284}
            height={126}
            priority
            unoptimized
          />
          <Image src="/ships/air/grandtour.svg" alt="" width={284} height={126} priority unoptimized />
        </div>
      </div>
    </section>
  );
}
