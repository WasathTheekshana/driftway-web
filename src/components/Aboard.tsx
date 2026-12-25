"use client";

import Image from "next/image";
import { useState } from "react";
import { Phone } from "./Phone";
import styles from "./Aboard.module.css";

export function Aboard() {
  const [typed, setTyped] = useState("");
  const app = typed.trim() || "WhatsApp";

  return (
    <section className={styles.section}>
      <div className={styles.cruise}>
        <Phone>
          <Image
            src="/screens/cruise.png"
            alt="The cockpit in flight: stars streak past a round window above a green screen reading Vesper Station, 23:04"
            width={1206}
            height={2622}
            sizes="370px"
          />
        </Phone>
        <div className={styles.text}>
          <h2>Prop it up and get on with it</h2>
          <p>
            The countdown runs in your cockpit while moons, satellites and other people&rsquo;s freighters go past the
            window. Lock the phone and it carries on in the Dynamic Island, on the Lock Screen and on your Apple Watch.
          </p>
        </div>
      </div>

      <div className={styles.shield}>
        <div className={styles.text}>
          <h2>Shut the app you always open</h2>
          <p>
            Choose which apps close during a flight, or allow only a few and close the rest. They open again when you
            land.
          </p>
          <label className={styles.field}>
            Which one gets you?
            <input
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder="WhatsApp"
              maxLength={18}
              autoComplete="off"
              spellCheck={false}
            />
          </label>
        </div>
        <Phone>
          <div className={styles.screen}>
            <Image src="/ships/air/puffin.svg" alt="" width={120} height={120} unoptimized />
            <p className={styles.title}>No {app} in space</p>
            <p>Your ship is mid-flight. {app} opens again the moment you land.</p>
            <span className={styles.back}>Back to the flight</span>
          </div>
        </Phone>
      </div>
    </section>
  );
}
