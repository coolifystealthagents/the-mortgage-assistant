import type { ComponentType } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ApprovalIcon, ArrowIcon, CalendarIcon, CalibrateIcon, DocumentIcon, MapIcon,
  MessageIcon, PartnerIcon, PipelineIcon, QueueIcon, ReviewIcon,
} from '@/components/Icons';
import { site } from '@/lib/site';
import '@/components/marketing/marketing.css';

export const metadata: Metadata = {
  title: 'Mortgage operations support services',
  description: 'Compare eight clearly bounded support roles for mortgage file, borrower, pipeline, closing, partner, and marketing workflows.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: `Mortgage operations support services | ${site.name}`,
    description: 'Choose a defined mortgage operations queue, see what the role needs and produces, and keep every lending decision with your authorized team.',
    images: [{ url: '/images/mortgage/heroes/services-workflow.jpg', width: 1672, height: 941, alt: 'Mortgage operations team mapping an administrative workflow around a conference table' }],
  },
};

const serviceIcons: Record<string, ComponentType> = {
  'loan-file-coordination': QueueIcon,
  'borrower-follow-up': MessageIcon,
  'crm-pipeline-support': PipelineIcon,
  'closing-coordination': CalendarIcon,
  'real-estate-partner-support': PartnerIcon,
  'mortgage-marketing-support': ApprovalIcon,
  'mortgage-appointment-coordination': CalendarIcon,
  'mortgage-post-closing-administration': DocumentIcon,
};

const workflow = [
  { icon: MapIcon, title: 'Trace the queue', detail: 'Identify where work enters, which system controls the record, and which exceptions interrupt the handoff.' },
  { icon: DocumentIcon, title: 'Write the contract', detail: 'Define required inputs, allowed actions, output format, completion evidence, permissions, and prohibited decisions.' },
  { icon: ReviewIcon, title: 'Pilot with review', detail: 'Run a limited set of work while a named client owner checks outputs and resolves questions.' },
  { icon: CalibrateIcon, title: 'Calibrate the role', detail: 'Return incomplete work, record exceptions, and add adjacent work only when the first queue is stable.' },
];

const roleStartingPoints: Record<string, { need: string; signal: string }> = {
  'loan-file-coordination': { need: 'The file is hard to reconstruct', signal: 'Documents arrive through multiple channels or open items lose their source and owner.' },
  'borrower-follow-up': { need: 'Borrower responses are scattered', signal: 'Routine reminders and borrower questions compete for licensed attention.' },
  'crm-pipeline-support': { need: 'The operating view is stale', signal: 'Dates, tasks, owners, or administrative fields disagree across systems.' },
  'closing-coordination': { need: 'Closing logistics keep changing', signal: 'Confirmations, schedules, and handoffs need one traceable logistics view.' },
  'real-estate-partner-support': { need: 'Partner updates interrupt the day', signal: 'Approved status communication needs a consistent source and privacy check.' },
  'mortgage-marketing-support': { need: 'Content approvals are fragmented', signal: 'Drafts, sources, disclosures, and final approvals separate across tools.' },
  'mortgage-appointment-coordination': { need: 'Appointments keep shifting', signal: 'Requests, reschedules, time zones, and meeting handoffs need one traceable owner.' },
  'mortgage-post-closing-administration': { need: 'Post-closing items stay open', signal: 'Missing records and follow-up dates need a visible administrative queue after closing.' },
};

const roleChoiceSummaries: Record<string, string> = {
  'loan-file-coordination': 'Documents arrive through several channels or open items lose their source. The assistant logs receipts and organizes the file into a source-linked document index and open-item list; CRM field updates belong to pipeline support.',
  'borrower-follow-up': 'Routine reminders and replies need a consistent trail. The assistant sends approved follow-ups and records responses in a dated outreach log; booking or rescheduling meetings belongs to appointment coordination.',
  'crm-pipeline-support': 'Approved fields, task owners, or milestone records are stale across systems. The assistant reconciles named sources and prepares a pipeline exception report; document intake and file indexing belong to loan file coordination.',
  'closing-coordination': 'A loan is approaching settlement and logistics keep changing. The assistant tracks confirmed dates, participants, and unresolved checklist items in a closing-readiness view, then hands the file to its post-closing owner.',
  'real-estate-partner-support': 'Real estate partners need timely, consistent progress updates. The assistant prepares approved partner communications and a contact log; direct borrower reminders stay with borrower follow-up support.',
  'mortgage-marketing-support': 'Campaign drafts, source material, and reviews are spread across tools. The assistant organizes the calendar and routes review-ready drafts, producing a version and approval log; your team approves claims and publication.',
  'mortgage-appointment-coordination': 'Borrower calls or internal reviews need to be booked or rescheduled. The assistant checks approved availability, confirms time zones, and sends invitations, producing a confirmed appointment and reschedule queue; it does not run loan-status reminders.',
  'mortgage-post-closing-administration': 'After settlement, outstanding records still need follow-up or filing. The assistant organizes permitted documents and tracks missing items in a post-closing register; settlement-day dates and participant logistics belong to closing coordination.',
};

export default function ServicesPage() {
  return <main className="mortgage-page services-index-page">
    <header className="services-visual-hero" aria-labelledby="services-title">
      <Image src="/images/mortgage/heroes/services-workflow.jpg" alt="Mortgage operations team mapping an administrative workflow around a conference table" fill priority sizes="100vw" />
      <div className="services-visual-shade" />
      <div className="services-visual-copy">
        <p className="mortgage-folio">Mortgage operations support</p>
        <h1 id="services-title">Choose the queue. Keep the decision.</h1>
        <p className="mortgage-deck">Eight focused support roles help mortgage brokers, lenders, and loan teams prepare records, maintain approved communication, and coordinate handoffs. Your authorized team keeps credit judgment, approvals, advice, and every regulated decision.</p>
        <div className="mortgage-page-actions">
          <Link id="cta-services-hero-roles" className="mortgage-button" href="#role-briefs">Compare the role briefs <ArrowIcon /></Link>
          <Link id="cta-services-hero-consultation" className="mortgage-button mortgage-button-light" href="/contact-us">Discuss your workflow <ArrowIcon /></Link>
        </div>
      </div>
    </header>

    <section className="services-purpose" aria-labelledby="services-purpose-title">
      <div><p className="mortgage-folio">A useful first scope</p><h2 id="services-purpose-title">Do not delegate a department. Stabilize one handoff.</h2></div>
      <div>
        <p>Begin where repeatable preparation is consuming licensed or borrower-facing time. The strongest first scope has a known source, a concrete output, an available reviewer, and an unambiguous route for exceptions.</p>
        <dl className="services-purpose-register">
          <div><dt>Known source</dt><dd>The role can point to the record behind each update.</dd></div>
          <div><dt>Reviewable output</dt><dd>A named owner can inspect what complete work looks like.</dd></div>
          <div><dt>Visible boundary</dt><dd>Questions and decisions return to an accountable professional.</dd></div>
        </dl>
      </div>
    </section>

    <section id="role-briefs" className="services-role-accordions" aria-labelledby="role-briefs-title">
      <header><p className="mortgage-folio">Start with the workflow that needs help</p><h2 id="role-briefs-title">Eight roles. Clear ownership for each handoff.</h2><p>Choose the kind of work taking up the most time. Each option shows what the assistant handles and what your team receives.</p></header>
      <div className="services-accordion-row">
        {site.services.map((service, index) => {
          const startingPoint = roleStartingPoints[service.slug];
          return <details className="services-role-panel" key={service.slug} open={index === 0}>
            <summary>
              <Image className="file-thumb" src={`/specialist-studio/catalog/${service.slug}.webp`} alt="" width={160} height={108} />
              <span className="services-role-choice-copy">
                <span className="services-role-choice-title">{service.name}</span>
                <span className="services-role-choice-description"><strong>Choose this when:</strong> {roleChoiceSummaries[service.slug] ?? service.short}</span>
              </span>
              <span className="services-role-toggle" aria-hidden="true"><span className="services-role-toggle-open">−</span><span className="services-role-toggle-closed">+</span></span>
            </summary>
            <div className="services-role-panel-body">
              <div>
                {startingPoint && <div className="services-role-start"><p className="mortgage-kicker">Start here · {startingPoint.need}</p><p>{startingPoint.signal}</p></div>}
                <p className="mortgage-kicker">The problem</p><p>{service.problem}</p>
                <p className="mortgage-kicker">Designed outcome</p><p>{service.outcome}</p>
                <Link className="mortgage-button services-role-brief-link" href={`/services/${service.slug}`}>Explore the {service.name} role brief <ArrowIcon /></Link>
              </div>
            </div>
          </details>;
        })}
      </div>
    </section>
    <section className="selection-guide" aria-label="Where is the loan file waiting?">
      <h2>Where is the loan file waiting?</h2>
      <div><h3>Before closing</h3><p>If a requested document has not arrived, borrower follow-up owns the reminder. If it has arrived but is missing from the file, start with loan file coordination.</p></div>
      <div><h3>After closing</h3><p>Route outstanding trailing documents to post-closing administration. Send questions that affect a credit decision to the lender.</p></div>
    </section>

    <section className="services-workflow" aria-labelledby="workflow-title">
      <div className="services-workflow-heading"><p className="mortgage-folio">From queue to controlled scope</p><h2 id="workflow-title">A launch workflow your team can inspect.</h2><p>Capacity is useful only when source, ownership, review, and exception handling remain visible.</p></div>
      <ol className="services-workflow-rail">
        {workflow.map(({ icon: Icon, title, detail }) => <li key={title}><span className="services-workflow-icon"><Icon /></span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
      </ol>
    </section>

    <section className="services-boundary-grid" aria-labelledby="services-boundary-title">
      <div className="services-boundary-feature"><p className="mortgage-folio">Operating boundary</p><h2 id="services-boundary-title">Preparation can move. Authority does not.</h2><p>Remote staff may organize records, prepare factual summaries, maintain permitted administrative fields, send approved routine communication, and surface exceptions.</p></div>
      <div className="services-boundary-decision"><h3>Your team decides</h3><p>Underwriting, credit, eligibility, pricing, disclosures, approvals, legal or financial advice, and every licensed or regulated matter stay with appropriately authorized client personnel.</p></div>
      <div className="services-boundary-control"><h3>Your team governs</h3><p>Your organization remains responsible for access, supervision, policies, privacy, security, retention, compliance, and the acceptance of every output.</p></div>
    </section>

    <section className="mortgage-closing services-closing" aria-labelledby="services-closing-title">
      <p className="mortgage-folio">Frame the first handoff</p><h2 id="services-closing-title">Bring one queue your team keeps reconstructing.</h2><p>We can use the source, output, reviewer, boundary, and exception path to identify a practical first role scope.</p><Link id="cta-services-final-consultation" className="mortgage-button" href="/contact-us">Discuss the workflow <ArrowIcon /></Link>
    </section>
  </main>;
}
