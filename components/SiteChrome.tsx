'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowIcon } from './Icons';
import { site } from '@/lib/site';

const insightLinks = [
  { href: '/blog', label: 'Blog', description: 'Practical mortgage operations guides' },
  { href: '/research', label: 'Research', description: 'Source-led operating briefs' },
];

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const insightsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    if (insightsRef.current) insightsRef.current.open = false;
  }, [pathname]);

  useEffect(() => {
    function closeActiveMenu(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      const details = insightsRef.current;
      if (details?.open) {
        details.open = false;
        details.querySelector<HTMLElement>('summary')?.focus();
        return;
      }

      if (mobileOpen) {
        setMobileOpen(false);
        mobileToggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', closeActiveMenu);
    return () => document.removeEventListener('keydown', closeActiveMenu);
  }, [mobileOpen]);

  return (
    <>
      <header data-site-header="sticky" className="site-header">
        <Link className="brand" href="/" aria-label={`${site.name} home`}>
          <Image src="/logo.svg" alt="" width={42} height={42} priority />
          <span>{site.name}<small className="standard-brand-credit">Powered by Stealth Agents</small></span>
        </Link>
        <button
          ref={mobileToggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span aria-hidden="true" className="nav-toggle-lines"><i /><i /><i /></span>
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
        <nav id="primary-navigation" className={mobileOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
          <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</Link>
          <Link href="/services" aria-current={isCurrent(pathname, '/services') ? 'page' : undefined}>Services</Link>
          <Link id="cta-global-header-bookcall" className={`button primary nav-cta${isCurrent(pathname, '/contact-us') ? ' is-current' : ''}`} aria-current={isCurrent(pathname, '/contact-us') ? 'page' : undefined} href="/contact-us">Contact Us</Link>
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer data-site-footer="true" className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-column">
          <Link className="footer-brand" href="/" aria-label={`${site.name} home`}>
            <Image src="/logo.svg" alt={`${site.name} logo`} width={48} height={48} />
            <span>{site.name}<small>Powered by Stealth Agents</small></span>
          </Link>
          <p>Specialist remote support for mortgage brokers, lenders, and loan teams.</p>
        </div>
        <nav className="footer-links footer-services" aria-label="Mortgage services">
          <strong>Mortgage services</strong>
          <Link href="/services">All Services</Link>
          {site.services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.name}</Link>)}
        </nav>
        <nav className="footer-links footer-navigation" aria-label="General navigation">
          <strong>Explore</strong>
          <Link href="/about">About</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/research">Research</Link>
          <Link href="/contact-us">Contact Us</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </nav>
      </div>
      <section className="site-parent-company" aria-label="Stealth Agents partnership">
        <a className="site-parent-logo" href="https://stealthagents.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit the Stealth Agents website">
          <Image src="/stealthagents-parent-logo.png" alt="Stealth Agents" width={158} height={53} loading="lazy" />
        </a>
        <div>
          <p>StealthAgents recruits and supports the remote professionals behind our services, from matching and onboarding to ongoing team support.</p>
          <a className="site-parent-link" href="https://stealthagents.com/" target="_blank" rel="noopener noreferrer">Explore Stealth Agents <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} The Mortgage Assistant. Mortgage decisions remain with licensed and authorized professionals.</p>
        <a href="https://themortgageassistant.com/">TheMortgageAssistant.com</a>
      </div>
    </footer>
  );
}
