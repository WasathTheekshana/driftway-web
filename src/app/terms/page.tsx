import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/Document";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using Driftway, its purchases and flying with friends.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Document title="Terms of use" updated="25 December 2026">
      <p>
        Your use of the Driftway app is covered by{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
          Apple&rsquo;s standard licence agreement
        </a>
        . The points below explain how it works in Driftway. If the two ever disagree, Apple&rsquo;s agreement comes
        first.
      </p>

      <h2>The free week and unlocking</h2>
      <p>
        You can start one free 7-day trial per Apple Account. It doesn&rsquo;t renew and you aren&rsquo;t charged when it
        ends. After that, new flights need a one-time purchase, which stays with your Apple Account. Your shipyard, ships
        and coins stay available either way.
      </p>

      <h2>Coins</h2>
      <p>
        Coins buy ships inside Driftway. They have no cash value and can&rsquo;t be exchanged, transferred or used
        anywhere else. Coins and ships are stored on your iPhone, so they can be lost if you delete the app without a
        backup. Coin packs can&rsquo;t be restored once they&rsquo;ve been added.
      </p>

      <h2>Refunds</h2>
      <p>
        Apple takes the payment, so Apple handles refunds. Ask at{" "}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2>Flying with friends</h2>
      <p>
        Your friends can see your call sign, so keep it civil and don&rsquo;t pretend to be someone else. We may remove an
        account that&rsquo;s used to harass people or to interfere with the service.
      </p>

      <h2>What to expect</h2>
      <p>
        Driftway is there to help you focus. It can&rsquo;t promise results, and it isn&rsquo;t a safety tool: don&rsquo;t
        rely on it to keep an app shut or to remind you of something important.
      </p>

      <h2>Contact</h2>
      <p>
        Write to <a href={`mailto:${site.email}`}>{site.email}</a>. How we handle your data is in the{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
    </Document>
  );
}
