import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What Forge collects, where it is stored, and how to get it deleted.',
};

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Privacy policy" title="Privacy" updated="October 2026">
      <section>
        <p>
          Forge is a fitness app made by a small team. This page says plainly what we collect and what we do with it.
          If anything here is unclear, email <a href="mailto:hello@forge-fitness.org">hello@forge-fitness.org</a>.
        </p>
      </section>

      <section>
        <h2>On this website</h2>
        <p>
          If you join the beta waitlist we store your <strong>email address</strong>, the goal you optionally pick, the
          time you signed up and your browser&apos;s user-agent string. That is all. We use it to send you a beta invite
          and, rarely, a note about the beta itself. There is no newsletter and no tracking pixels on this site.
        </p>
      </section>

      <section>
        <h2>In the app</h2>
        <p>While Forge is in beta, the app stores the data you enter so it can show it back to you and plan your training:</p>
        <ul>
          <li>Account details: email, display name, and basic profile such as units and training goal.</li>
          <li>Workouts: exercises, sets, reps, weights, rest times and notes.</li>
          <li>Nutrition and supplement logs, if you use those features.</li>
          <li>Messages you send to the AI coach, so it can answer in the context of your training history.</li>
          <li>Basic device and crash information to fix bugs.</li>
        </ul>
        <p>
          We do not ask for health data from other apps or wearables yet. If we add that later, it will be opt-in and this
          page will say so.
        </p>
      </section>

      <section>
        <h2>Where it lives</h2>
        <p>
          App data is stored in <strong>Supabase</strong> (a hosted Postgres database) under your account. Waitlist emails
          are stored in private storage on Vercel, which also hosts this website. Requests to the AI coach are sent to a
          third-party model provider to generate a reply; we send the minimum needed for the answer.
        </p>
      </section>

      <section>
        <h2>What we do not do</h2>
        <ul>
          <li>We do not sell your data, and we do not share it with advertisers.</li>
          <li>We do not use your workouts or messages to train public AI models.</li>
          <li>We do not show ads.</li>
        </ul>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          Email <a href="mailto:hello@forge-fitness.org?subject=Delete%20my%20data">hello@forge-fitness.org</a> from the
          address you signed up with and we will delete your waitlist entry or your whole app account, including every
          log, within 30 days. You can also export your data on request.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>
          This is a beta, so things will change. When this policy changes in a way that matters, we will update the date
          above and tell beta users by email.
        </p>
      </section>
    </LegalPage>
  );
}
