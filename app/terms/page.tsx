import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms for using the Forge beta app and this website.',
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Terms of use" title="Terms" updated="October 2026">
      <section>
        <p>
          These terms cover this website and the Forge beta app. By using either, you agree to them. They are short on
          purpose; questions go to <a href="mailto:hello@forge-fitness.org">hello@forge-fitness.org</a>.
        </p>
      </section>

      <section>
        <h2>It is a beta</h2>
        <p>
          Forge is pre-release software. Features will change, break, and sometimes disappear. We may reset or migrate
          data between beta versions; we will warn you first where we can, but please do not treat Forge as your only
          record of your training yet.
        </p>
      </section>

      <section>
        <h2>Not medical advice</h2>
        <p>
          Forge, including the AI coach, offers general fitness and nutrition information. It is not a doctor,
          physiotherapist or dietitian and does not know your medical history. Check with a qualified professional before
          starting or changing a training or nutrition programme, and stop if something hurts. You are responsible for how
          you train.
        </p>
      </section>

      <section>
        <h2>Your account</h2>
        <ul>
          <li>You must be 16 or older to use Forge.</li>
          <li>Keep your login to yourself and tell us if you think it has been compromised.</li>
          <li>You own the data you enter. You give us permission to store and process it to run the app for you.</li>
          <li>Do not use Forge to harass others, break the law, or try to break the service.</li>
        </ul>
      </section>

      <section>
        <h2>Our side</h2>
        <p>
          We provide Forge as-is during the beta, free of charge, with no guarantee of uptime or fitness for a particular
          purpose. To the extent the law allows, we are not liable for losses arising from your use of the beta. We may
          suspend accounts that abuse the service.
        </p>
      </section>

      <section>
        <h2>Leaving</h2>
        <p>
          You can stop using Forge at any time and ask us to delete your account by emailing{' '}
          <a href="mailto:hello@forge-fitness.org?subject=Delete%20my%20account">hello@forge-fitness.org</a>. See the{' '}
          <a href="/privacy">privacy policy</a> for what we hold.
        </p>
      </section>

      <section>
        <h2>Changes</h2>
        <p>We will update the date above when these terms change and tell beta users by email when the change matters.</p>
      </section>
    </LegalPage>
  );
}
