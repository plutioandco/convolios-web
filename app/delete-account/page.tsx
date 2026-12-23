import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Delete your Convolios account",
  description: "How to delete your Convolios account and everything kept with it, in the app or by email.",
  alternates: { canonical: "/delete-account" },
};

export default function DeleteAccountPage() {
  return (
    <article className="legal">
      <h1>Delete your Convolios account</h1>

      <p>The quickest way is in the app. It takes effect at once.</p>

      <p><strong>On your computer</strong></p>
      <ol>
        <li>Open Settings, then Profile.</li>
        <li>Choose Delete account.</li>
        <li>Type your email to confirm.</li>
      </ol>

      <p><strong>On your phone</strong></p>
      <ol>
        <li>Tap your picture, top right.</li>
        <li>Choose Delete account, then confirm.</li>
      </ol>

      <h2>Can’t open the app?</h2>
      <p>
        Email <a href="mailto:hello@convolios.com?subject=Delete%20my%20account">hello@convolios.com</a>{" "}
        from the address you sign in with, with the subject “Delete my account”. We’ll write back to
        that address to check it’s you. Once you answer, your account is deleted within 30 days, and
        we’ll tell you when it’s done.
      </p>
      <p>
        <a href="mailto:hello@convolios.com?subject=Delete%20my%20account">Email us</a>
      </p>

      <h2>What’s deleted</h2>
      <ul>
        <li>Your sign-in: your email address, and your name and picture if you signed in with Google</li>
        <li>The list of your devices</li>
        <li>Everything our server passes between your devices. It’s sealed, and we hold no key to open it</li>
        <li>The copy of your messages on each device, the next time Convolios opens there with internet</li>
      </ul>

      <h2>What stays</h2>
      <ul>
        <li>Your messages in WhatsApp, Gmail and your other apps. Deleting Convolios doesn’t touch them</li>
        <li>Events you added to Google Calendar</li>
        <li>Backups, for up to 90 days</li>
      </ul>
      <p>
        If you ask by email or delete from your phone, also remove Convolios from the linked devices in
        WhatsApp and the active sessions in Telegram. Deleting on your computer does that for you.
      </p>
      <p>
        Convolios is made by Plutio LTD (company no. 09856706, England &amp; Wales).{" "}
        <Link href="/privacy">Privacy Policy</Link>
      </p>
    </article>
  );
}
