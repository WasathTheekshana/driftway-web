import type { Metadata } from "next";
import Link from "next/link";
import { Document } from "@/components/Document";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Help with Driftway: turning back, blocked apps, purchases and accounts.",
  alternates: { canonical: "/support" },
};

export default function Support() {
  return (
    <Document title="Support">
      <p>
        Email <a href={`mailto:${site.email}?subject=Driftway`}>{site.email}</a>. If something is broken, include your
        iPhone model, your iOS version and what you were doing.
      </p>

      <h2>I started a flight by mistake</h2>
      <p>
        Tap <strong>Cancel departure</strong> in the first 10 seconds and nothing is logged. After that, turning back
        wrecks the ship for that flight. You still own it and can fly it again.
      </p>

      <h2>Can I lock my phone or use other apps?</h2>
      <p>
        Yes. The flight carries on either way. Only turning back ends it early. To keep yourself out of certain apps,
        turn on the flight shield.
      </p>

      <h2>How do I shut apps during a flight?</h2>
      <p>
        Open Settings in Driftway and find <strong>Flight shield</strong>. Choose <strong>Block</strong> to shut the apps
        you pick, or <strong>Allow only</strong> to shut everything else. iOS will ask for Screen Time access the first
        time.
      </p>

      <h2>An app stayed shut after I landed</h2>
      <p>
        Open Driftway once and the shield lifts. If it doesn&rsquo;t, set Flight shield to <strong>Off</strong>, or turn
        off Driftway&rsquo;s Screen Time access in iOS Settings.
      </p>

      <h2>I&rsquo;ve paid but flights are locked</h2>
      <p>
        Open Settings in Driftway and tap <strong>Restore purchase</strong> while signed in to the Apple Account you
        bought it with. For a refund, go to <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2>How do I delete my account?</h2>
      <p>
        Open Settings in Driftway and choose <strong>Delete account</strong>. The{" "}
        <Link href="/privacy">privacy policy</Link> explains what that removes.
      </p>
    </Document>
  );
}
