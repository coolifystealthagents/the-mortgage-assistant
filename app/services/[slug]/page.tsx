import { handoffExamples } from "./handoff-examples";
import './role-guide.css';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';
import '@/components/marketing/marketing.css';

function originalParams() {
  return site.services.map(({ slug }) => ({ slug }));
}

async function originalMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  return service ? {
    title: service.name,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | ${site.name}`,
      description: service.short,
      images: [{ url: service.image, width: 1536, height: 1024, alt: service.imageAlt }],
    },
  } : {};
}



async function OriginalService({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service) notFound();

  const relatedRoles = service.relatedRoles
    .map((relatedSlug) => serviceBySlug(relatedSlug))
    .filter((role): role is NonNullable<typeof role> => Boolean(role));
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.short,
    url: `https://${site.domain}/services/${service.slug}`,
    provider: { '@type': 'Organization', name: site.name, url: `https://${site.domain}` },
    audience: { '@type': 'Audience', audienceType: site.audience },
    image: `https://${site.domain}${service.image}`,
  };


  const example = handoffExamples[service.slug];
  return <main className="role-guide">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c') }} />
    <div className="rg-top">
      <header className="rg-wrap rg-intro">
        <div className="rg-copy">
          <p className="rg-cap">Mortgage operations</p>
          <h1>{service.name}</h1>
          <p>{service.short}</p>
          <div className="rg-actions"><Link id={`cta-services-${service.slug}-hero`} className="rg-action" href="/contact-us">Discuss this role ↗</Link><Link className="rg-text-link" href="/services">Compare services</Link></div>
        </div>
        <figure className="rg-preview">
          <div className="rg-photo"><Image src={service.image} alt={service.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 46vw" /></div>
          <figcaption><small>File handoff</small><strong>{service.outcome}</strong></figcaption>
        </figure>
      </header>
      <dl className="rg-wrap rg-facts">
        <div><dt>Best fit</dt><dd>Mortgage operations teams</dd></div>
        <div><dt>Starting input</dt><dd>{service.clientInputs[0]}</dd></div>
        <div><dt>First output</dt><dd>{service.outputs[0]}</dd></div>
        <div><dt>Review owner</dt><dd>Authorized loan team</dd></div>
      </dl>
    </div>
    <nav aria-label="Service sections" className="rg-menu"><div className="rg-wrap">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a>{example && <a href="#example">Example handoff</a>}<a href="#faq">Questions</a><a href="#related">Related</a>
    </div></nav>
    <section id="overview" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Problem and audience</p><h2>Where files get held up</h2></div><div><p>{service.problem}</p></div>
    </section>
    <section id="scope" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Inputs and outputs</p><h2>What the work includes</h2></div><div className="rg-panels">
        <article className="rg-panel"><h3>What your team provides</h3><ul className="rg-list">{service.clientInputs.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>Responsibilities</h3><ul className="rg-list">{service.tasks.map(item => <li key={item}>{item}</li>)}</ul></article>
        <article className="rg-panel"><h3>What your team receives</h3><ul className="rg-list">{service.outputs.map(item => <li key={item}>{item}</li>)}</ul></article>
      </div>
    </section>
    <section id="workflow" className="rg-band rg-dark ">
      <div className="rg-wrap"><div className="rg-head"><p className="rg-cap">Launch workflow</p><h2>From intake to file review</h2></div><ol className="rg-steps">{service.launchSteps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></div>
    </section>
    <section id="controls" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Quality controls</p><h2>How the work is checked</h2></div><div className="rg-two"><article><h3>Before handoff</h3><ul className="rg-list">{service.qualityControls.map(item => <li key={item}>{item}</li>)}</ul></article><article><h3>Decision boundaries</h3><ul className="rg-list">{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></article></div>
    </section>
    <section id="fit" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Ideal use cases</p><h2>Teams this role supports</h2></div><ul className="rg-list">{service.idealFor.map(item => <li key={item}>{item}</li>)}</ul>
    </section>
    <section id="scenarios" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Operating scenarios</p><h2>At the loan desk</h2></div><div className="rg-cases"><article className="rg-case"><h3>{service.scenarios[0].title}</h3><p>{service.scenarios[0].detail}</p></article>{service.scenarios.slice(1).map(item => <article className="rg-case" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
    </section>
    {example && <>
      <section id="example" className="rg-wrap rg-band">
        <div className="rg-head">
          <p className="rg-cap">Example handoff</p>
          <h2>{example.title}</h2>
        </div>
        <div className="rg-panels">
          <article className="rg-panel"><h3>What comes in</h3><p>{example.request}</p></article>
          <article className="rg-panel"><h3>What the assistant does</h3><p>{example.action}</p></article>
          <article className="rg-panel"><h3>What your team receives</h3><p>{example.handoff}</p></article>
        </div>
      </section>
      <section className="rg-wrap rg-band rg-lead">
        <div className="rg-head"><p className="rg-cap">Ongoing work</p><h2>Keeping the queue current</h2></div>
        <div className="rg-two">
          <div><h3>During each shift</h3><p>{example.routine}</p></div>
          <div><h3>At the team review</h3><p>{example.review}</p></div>
        </div>
      </section>
    </>}
    <section id="faq" className="rg-wrap rg-band rg-lead">
      <div className="rg-head"><p className="rg-cap">Frequently asked questions</p><h2>Before you get started</h2></div><div className="rg-questions">{service.faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
    </section>
    <section id="related" className="rg-wrap rg-band ">
      <div className="rg-head"><p className="rg-cap">Related services</p><h2>Related roles and field notes</h2></div><div className="rg-related">{relatedRoles.map(item => <Link key={item.slug} href={`/services/${item.slug}`}><strong>{item.name} ↗</strong><span>{item.short}</span></Link>)}</div><div className="rg-reading">{service.relatedContent.map(item => <Link className="rg-text-link" key={item.href} href={item.href}>{item.title} ↗</Link>)}</div>
    </section>
<section className="rg-end"><div className="rg-wrap"><h2>Ready to scope your first file handoff?</h2><Link className="rg-action" id={`cta-services-${service.slug}-consultation`} href="/contact-us">Plan a workflow consultation ↗</Link></div></section>
  </main>;
}
import {serviceRecords,serviceMeta,ServiceGuide} from "../_guide/Guide";
type ServiceProps=Parameters<typeof OriginalService>[0];
export async function generateStaticParams(){const previous=await originalParams();return [...new Set([...previous.map(item=>item.slug),...Object.keys(serviceRecords)])].map(slug=>({slug}));}
export async function generateMetadata(props:ServiceProps){const {slug}=await props.params;return Object.prototype.hasOwnProperty.call(serviceRecords,slug)?serviceMeta(serviceRecords[slug]):originalMetadata(props);}
export default async function PublishedService(props:ServiceProps){const {slug}=await props.params;return Object.prototype.hasOwnProperty.call(serviceRecords,slug)?<ServiceGuide page={serviceRecords[slug]}/>:OriginalService(props);}
