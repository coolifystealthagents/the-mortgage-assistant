import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Consultation next steps', robots: { index: false, follow: false } };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function firstParam(params: Record<string, string | string[] | undefined>, ...names: string[]) {
  for (const name of names) {
    const value = firstValue(params[name]);
    if (value) return value;
  }
  return undefined;
}

function formatMeetingTime(value?: string, timeZone?: string) {
  if (!value || !timeZone) return undefined;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return undefined;
  try {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
      timeZone,
    }).format(date);
  } catch {
    return undefined;
  }
}

function safeRescheduleUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && (url.hostname === 'oncehub.com' || url.hostname.endsWith('.oncehub.com'))
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

export default async function NextPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const bookingPage = firstParam(params, 'bookingPage', 'bookingCalendarId', 'Booking Calendar ID');
  const creationTime = firstParam(params, 'creationTime', 'meetingCreationTime', 'Meeting creation time');
  const meetingTime = firstParam(params, 'meetingTime', 'meetingStartingTime', 'meetingStartTime', 'Meeting starting time');
  const timeZone = firstParam(params, 'timeZone', 'timezone', 'Time zone');
  const status = firstParam(params, 'meetingStatus', 'status', 'Meeting status')?.toLowerCase();
  const oldRedirectConfirms = Boolean(bookingPage && creationTime && meetingTime);
  const calendarRedirectConfirms = Boolean(
    bookingPage && meetingTime && status && ['scheduled', 'confirmed'].includes(status),
  );
  const bookingConfirmed = oldRedirectConfirms || calendarRedirectConfirms;
  const formattedMeetingTime = bookingConfirmed ? formatMeetingTime(meetingTime, timeZone) : undefined;
  const rawDuration = bookingConfirmed ? firstParam(params, 'durationMinutes', 'duration', 'Duration') : undefined;
  const durationMinutes = rawDuration && /^\d{1,3}$/.test(rawDuration) && Number(rawDuration) > 0
    ? Number(rawDuration)
    : undefined;
  const rescheduleUrl = bookingConfirmed
    ? safeRescheduleUrl(firstParam(params, 'rescheduleUrl', 'rescheduleURL', 'rescheduleLink'))
    : undefined;

  return (
    <main className="booking-next-page">
      <section className="booking-next-panel" aria-labelledby="booking-next-title">
        <p className="eyebrow">{bookingConfirmed ? 'Consultation confirmed' : 'Scheduling not finished'}</p>
        <h1 id="booking-next-title">
          {bookingConfirmed ? 'Your consultation is booked.' : 'Choose a time for your consultation.'}
        </h1>
        <p className="booking-next-lead">
          {bookingConfirmed
            ? 'Check the email account you used to book for the calendar invitation and OnceHub confirmation. The invitation or confirmation email contains the meeting location and joining instructions. If you do not see it, check your spam folder and confirm which email address you used.'
            : 'This page does not have booking confirmation details yet. If you have not selected a time, return to the scheduling step to finish booking.'}
        </p>

        {bookingConfirmed && (formattedMeetingTime || durationMinutes || rescheduleUrl) && (
          <dl className="booking-next-details" aria-label="Verified booking details">
            {formattedMeetingTime && <div><dt>Scheduled time</dt><dd><time dateTime={meetingTime}>{formattedMeetingTime}</time></dd></div>}
            {durationMinutes && <div><dt>Duration</dt><dd>{durationMinutes} minutes</dd></div>}
            {rescheduleUrl && <div><dt>Need to change your time?</dt><dd><a href={rescheduleUrl}>Open your OnceHub rescheduling page</a></dd></div>}
          </dl>
        )}

        <div className="booking-next-checklist">
          <h2>{bookingConfirmed ? 'Bring one workflow to the conversation' : 'When you book, bring one workflow'}</h2>
          <p>A short, concrete example is enough to make the consultation useful:</p>
          <ol>
            <li>One recurring mortgage workflow, such as loan-file intake, a rate-lock expiry review, or post-closing package collection.</li>
            <li>Its current handoff and the person or role that owns the next step.</li>
            <li>The outcome you want to improve, such as less rework, a clearer queue, or a more reliable follow-up rhythm.</li>
          </ol>
          <p className="booking-next-note">Please keep examples general. Do not include borrower names, account details, or file-specific information.</p>
        </div>

        <div className="booking-next-actions">
          {!bookingConfirmed && <Link className="button primary" href="/thank-you">Continue to scheduling</Link>}
          <Link className="booking-guide-link" href="/blog">Read the practical mortgage operations guides</Link>
        </div>
      </section>
    </main>
  );
}
