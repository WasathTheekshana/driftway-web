"use client";

import Image from "next/image";
import { useState } from "react";
import { fleet, type Ship } from "@/lib/fleet";
import styles from "./Fleet.module.css";

function flightTime(coins: number) {
  if (coins < 60) return "";
  const hours = Math.floor(coins / 60);
  const minutes = coins % 60;
  return `${hours} hr${minutes ? ` ${minutes} min` : ""} of flying`;
}

function size(width: number, height: number) {
  return { "--w": width, "--h": height } as React.CSSProperties;
}

function Berth({ ship }: { ship: Ship }) {
  return (
    <li className={styles.berth} style={size(ship.width, ship.height)}>
      <div className={styles.stand}>
        <Image
          src={`/ships/${ship.id}.svg`}
          alt=""
          width={ship.width}
          height={ship.height}
          loading="eager"
          unoptimized
        />
        <Image
          style={size(ship.wreckWidth, ship.wreckHeight)}
          src={`/wrecks/${ship.id}.svg`}
          alt=""
          width={ship.wreckWidth}
          height={ship.wreckHeight}
          unoptimized
        />
      </div>
      <h3>{ship.name}</h3>
      <p>{ship.role}</p>
      <p className={styles.price}>{ship.price ? `${ship.price.toLocaleString("en-US")} coins` : "Yours from day one"}</p>
      <p>{flightTime(ship.price)}</p>
    </li>
  );
}

export function Fleet() {
  const [wrecked, setWrecked] = useState(false);

  return (
    <section id="fleet" className={styles.section} data-wrecked={wrecked}>
      <div className={styles.head}>
        <h2>Twelve ships, all paid for in minutes</h2>
        <div>
          <p>
            Every minute you finish earns a coin, and coins buy ships. They&rsquo;re drawn here to the same scale. Any
            ship you own can fly any length of session.
          </p>
          <button className="key" aria-pressed={wrecked} onClick={() => setWrecked(!wrecked)}>
            {wrecked ? "Put them back together" : "See them wrecked"}
          </button>
        </div>
      </div>
      <ul className={styles.line} tabIndex={0} aria-label="The fleet, smallest price first. Scrolls sideways.">
        {fleet.map((ship) => (
          <Berth key={ship.id} ship={ship} />
        ))}
      </ul>
    </section>
  );
}
