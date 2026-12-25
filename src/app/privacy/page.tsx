import type { Metadata } from "next";
import { Document } from "@/components/Document";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Driftway stores, where it goes and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <Document title="Privacy policy" updated="25 December 2026">
      <p>
        Driftway works without an account, and most of what it knows stays on your iPhone. If you sign in to fly with
        friends, some details are stored online so they can see you. There are no ads, no analytics and no tracking, and
        your data is never sold.
      </p>
      <p>
        Driftway is made by Wasath, an independent developer. For anything about your data, write to{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>What stays on your devices</h2>
      <ul>
        <li>Your flights, wrecks and shipyard.</li>
        <li>Your coins, ships, daily goal and settings.</li>
        <li>
          The apps you choose to shut or allow during a flight. Apple&rsquo;s Screen Time gives Driftway private tokens
          for them. Your choices, and which apps you use, are never sent to us.
        </li>
        <li>Reminders and arrival notices, which are scheduled on the phone.</li>
      </ul>
      <p>
        If you use the Apple Watch app, your phone and watch share the current flight directly. Your device backups are
        covered by Apple&rsquo;s own policy.
      </p>

      <h2>What&rsquo;s stored online if you sign in</h2>
      <p>Signing in with Apple or Google is optional. If you do, we store:</p>
      <ul>
        <li>
          An account ID, plus the name and email address Apple or Google shares. With Apple, you can hide your email.
        </li>
        <li>
          Your call sign, current ship, minutes flown this week, friend code, and when your current flight ends. Your
          friends can see these.
        </li>
        <li>Your friends list and any convoy invitations.</li>
        <li>
          Convoys you join: the code, destination, length, times, result, and each pilot&rsquo;s call sign and ship.
          Other people in the convoy can see this, and so can someone who has its code.
        </li>
      </ul>
      <p>This is used only to sign you in and to run friends, convoys and the leaderboard.</p>

      <h2>Who handles it</h2>
      <ul>
        <li>
          <strong>Google Firebase</strong> runs sign-in and the database. The database is in Mumbai, India. Sign-in may
          be processed in other countries, including the United States, and Google logs technical details such as IP
          addresses to keep it secure. See <a href="https://firebase.google.com/support/privacy">Firebase privacy</a>.
        </li>
        <li>
          <strong>Apple</strong> handles every purchase. We can see that you bought something, but never your card or
          billing details. See <a href="https://www.apple.com/legal/privacy/">Apple&rsquo;s privacy policy</a>.
        </li>
        <li>
          <strong>Google Sign-In</strong> is used if you choose it. See{" "}
          <a href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</a>.
        </li>
      </ul>
      <p>We don&rsquo;t share your data with anyone else unless the law requires it.</p>

      <h2>Keeping and deleting it</h2>
      <p>
        Online details are kept while you have an account. To delete it, open Settings in the app and choose{" "}
        <strong>Delete account</strong>. That removes your sign-in, profile, friends, friend code and the invitations
        you&rsquo;ve received. It also takes you out of every convoy you were in. The convoy itself stays, without your
        call sign, ship or account ID, because other pilots flew in it too.
      </p>
      <p>
        Invitations you&rsquo;ve sent show your call sign until your friend answers or clears them. Email us if you want
        one removed sooner.
      </p>
      <p>Deleting the app removes what was stored on that device.</p>

      <h2>Your choices</h2>
      <p>
        You can use Driftway without signing in, turn off notifications, and take back Screen Time access in iOS
        Settings. You can also email us to ask for a copy of your online data, or to have it corrected or deleted. You
        may have more rights where you live, including the right to complain to your data protection authority.
      </p>

      <h2>Children</h2>
      <p>
        Accounts aren&rsquo;t meant for children under 13, or under the age your country sets for agreeing to this
        yourself. If a child has made one, email us and we&rsquo;ll delete it.
      </p>

      <h2>This website</h2>
      <p>
        The site sets no cookies and has no analytics. The company hosting it may keep standard server logs, such as IP
        addresses, for security. If you email us, we keep the message so we can reply.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version goes here with a new date. We&rsquo;ll point out big changes in the app.</p>
    </Document>
  );
}
