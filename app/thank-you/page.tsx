import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Choose a time', robots: { index: false, follow: false } };

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="content-wrap scheduling-panel" aria-labelledby="schedule-heading">
        <div className="schedule-heading">
          <p className="eyebrow">Step 2 of 2 · Request received</p>
          <h1 id="schedule-heading">Choose a time for your consultation.</h1>
        </div>
        <iframe
          className="booking-frame"
          title="Schedule your free mortgage operations consultation"
          src="https://go.oncehub.com/StealthAgentsTeam?brdr=1pxd8d8d8&dt=&em=1&Si=1"
          loading="eager"
        />
        <div className="schedule-options">
          <p>If the scheduler does not load, open the secure booking page in a new tab.</p>
          <a className="button primary" href="https://go.oncehub.com/StealthAgentsTeam" target="_blank" rel="noopener noreferrer">
            Open scheduling page
          </a>
          <Link className="quiet-link" href="/services">Review specialist roles</Link>
        </div>
      </section>
      <section className="content-wrap booking-confirmation" aria-label="Request confirmation">
        <h2>Your staffing brief is in.</h2>
        <p>Select a convenient time to discuss the workflow, role boundaries, and next steps. Please do not send borrower financial details or nonpublic personal information through this page.</p>
      </section>
    </main>
  );
}
