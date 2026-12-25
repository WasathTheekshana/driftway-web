"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./Crew.module.css";

const convoy = [
  { ship: "mule", pilot: "Otto", width: 116, height: 84, wreckWidth: 164, wreckHeight: 108 },
  { ship: "lantern", pilot: "Mira", width: 132, height: 112, wreckWidth: 180, wreckHeight: 136 },
  { ship: "wren", pilot: "Sana", width: 124, height: 72, wreckWidth: 172, wreckHeight: 96 },
  { ship: "kestrel", pilot: "You", width: 152, height: 80, wreckWidth: 200, wreckHeight: 104 },
];

export function Crew() {
  const [down, setDown] = useState(false);

  return (
    <section id="crew" className={styles.section} data-down={down}>
      <div className={styles.head}>
        <h2>Fly in convoy. Nobody turns back.</h2>
        <div>
          <p>
            Send friends a code and leave together. If one of you quits, every ship goes down, so nobody wants to be the
            one. There&rsquo;s a weekly leaderboard for your crew too.
          </p>
          <button className="key" onClick={() => setDown(!down)}>
            {down ? "Fly it again" : "Make Otto quit"}
          </button>
          <span className="srOnly" role="status">
            {down && "Otto turned back. The whole convoy went down."}
          </span>
        </div>
      </div>
      <ul className={styles.sky}>
        {convoy.map((member) => (
          <li key={member.ship}>
            <div className={styles.craft}>
              <Image
                src={`/ships/air/${member.ship}.svg`}
                alt=""
                width={member.width}
                height={member.height}
                unoptimized
              />
              <Image
                src={`/wrecks/${member.ship}.svg`}
                alt=""
                width={member.wreckWidth}
                height={member.wreckHeight}
                unoptimized
              />
            </div>
            <span className={styles.pilot}>{member.pilot}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
