import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import { ArticleToc } from '@/components/editorial/ArticleToc';
import { headingId } from '@/components/editorial/headingId';
import { blogPosts, blogBySlug } from '@/lib/content';
import { site } from '@/lib/site';
import styles from '../editorial.module.css';

const displayPublishedDate = (value: string) => new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`));

const inlineLinkPattern = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g;

function renderInline(text: string) {
  const parts: Array<string | { label: string; href: string }> = [];
  let lastIndex = 0;
  for (const match of text.matchAll(inlineLinkPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    parts.push({ label: match[1], href: match[2] });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  if (parts.length === 1 && typeof parts[0] === 'string') return text;
  return parts.map((part, index) =>
    typeof part === 'string' ? (
      part
    ) : (
      <a key={`${part.href}-${index}`} className={styles.inlineLink} href={part.href}>
        {part.label}
      </a>
    ),
  );
}

function ArticleBanner({
  position,
  eyebrow,
  heading,
  body,
  linkId,
  headingIdValue,
}: {
  position: 'top' | 'middle' | 'bottom';
  eyebrow: string;
  heading: string;
  body: string;
  linkId: string;
  headingIdValue?: string;
}) {
  const content = (
    <>
      <div className={styles.bannerCopy}>
        <p className={styles.bannerEyebrow}>{eyebrow}</p>
        <h2 id={headingIdValue}>{heading}</h2>
        <p>{body}</p>
      </div>
      <Link id={linkId} className={styles.bannerButton} href="/contact-us" data-banner-cta>
        Book a free consultation
      </Link>
    </>
  );
  if (position === 'bottom') {
    return <section className={styles.finalCta} data-article-banner={position}>{content}</section>;
  }
  return (
    <section className={`${styles.banner} ${styles[`banner${position[0].toUpperCase()}${position.slice(1)}`]}`} data-article-banner={position}>
      {content}
    </section>
  );
}

const origin = `https://${site.domain}`;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: `${site.name} Editorial Team` }],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      images: post.thumbnail ? [{ url: post.thumbnail, alt: `Editorial cover for “${post.title}”` }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) notFound();

  const sameCategory = blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category);
  const related = (sameCategory.length > 0
    ? sameCategory
    : blogPosts.filter((item) => item.slug !== post.slug)
  ).slice(0, 3);
  const faqHeading = 'Common questions answered';
  const ctaHeading = 'Turn the workflow into a clear role brief';
  const tocItems = [
    ...post.sections.map((section) => ({ label: section.heading })),
    ...(post.faq.length ? [{ label: faqHeading }] : []),
    { label: ctaHeading },
  ];
  const middleBannerAfter = Math.min(2, post.sections.length - 1);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    mainEntityOfPage: `${origin}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name },
    ...(post.thumbnail ? { image: `${origin}${post.thumbnail}` } : {}),
  };
  const faqSchema = post.faq.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  } : null;

  return (
    <main className={styles.page} id="article-top">
      <div className={styles.progress} aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />}

      <header className={`${styles.hero} ${styles.articleHero} owner-split-hero`} data-article-hero>
        <div className={styles.heroInner}>
          <p className={styles.kicker}><Link href="/blog">Field notes</Link> / {post.category}</p>
          <h1>{post.title}</h1>
          <p className={styles.deck}>{post.description}</p>
          <p className={styles.byline}>
            <span>By {site.name} Editorial Team</span>
            <span>Published <time dateTime={post.publishedAt}>{displayPublishedDate(post.publishedAt)}</time></span>
            <span>{post.readTime}</span>
          </p>
          <details className={styles.mobileToc} data-mobile-toc>
            <summary>Contents <span>{tocItems.length} sections</span></summary>
            <nav aria-label="Article contents mobile">
              <ol>
                {tocItems.map((item, index) => (
                  <li key={`${item.label}-${index}`}>
                    <a href={`#${headingId(item.label)}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>
        </div>
        {post.thumbnail && (
          <figure className={`${styles.heroImage} ${styles.articleHeroImage}`}>
            <Image
              className={styles.heroImg}
              src={post.thumbnail}
              alt={`Editorial cover for “${post.title}”`}
              width={1200}
              height={630}
              priority
              sizes="(max-width: 720px) calc(100vw - 2.5rem), (max-width: 1024px) 44vw, 560px"
            />
          </figure>
        )}
      </header>

      <div className={`${styles.articleShell} ${styles.blogShell}`}>
        <article className={`${styles.article} article-body`} data-article-body>
          <ArticleBanner
            position="top"
            eyebrow="Loan file support"
            heading="Keep the loan file moving"
            body="Share the queue, the documents, and the review points. We will help define the next step."
            linkId="cta-blog-top-schedulecall"
          />

          {post.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section className={styles.articleSection}>
                <h2 id={headingId(section.heading)}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{renderInline(paragraph)}</p>)}
                {section.table && (
                  <div className={styles.tableWrap}>
                    <table className={styles.articleTable}>
                      <caption>{section.table.title}</caption>
                      <thead>
                        <tr>
                          {section.table.columns.map((column) => <th key={column} scope="col">{column}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')}>
                            {row.map((cell, cellIndex) => <td key={`${cell}-${cellIndex}`}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {index === 1 && (
                  <p className={styles.contextNote}>
                    To translate this boundary into a scoped position, review our <Link className={styles.inlineLink} href={post.internalService}>specialist service responsibilities and workflow examples</Link>.
                  </p>
                )}
                {index === Math.min(3, post.sections.length - 1) && (
                  <p className={styles.contextNote}>
                    Source check: <a className={styles.inlineLink} href={post.source.url} rel="noopener noreferrer">{post.source.label}</a> provides the public guidance used to test the assumptions in this workflow.
                  </p>
                )}
                {index === Math.min(5, post.sections.length - 1) && (
                  <p className={styles.contextNote}>
                    Continue with <Link className={styles.inlineLink} href={post.internalSibling}>our related guide to the next mortgage workflow</Link> and compare its handoff points with this one.
                  </p>
                )}
              </section>
              {index === middleBannerAfter && (
                <ArticleBanner
                  position="middle"
                  eyebrow="A clear next step"
                  heading="Make the handoff easier to review"
                  body="Start with one recurring task and one accountable owner. We will map the scope, evidence, and review points."
                  linkId="cta-blog-middle-schedulecall"
                />
              )}
            </Fragment>
          ))}

          {post.faq.length > 0 && (
            <section className={styles.articleSection}>
              <h2 id={headingId(faqHeading)}>{faqHeading}</h2>
              {post.faq.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </section>
          )}

          <ArticleBanner
            position="bottom"
            eyebrow="From field note to operating brief"
            heading={ctaHeading}
            body="Bring the recurring work that takes the most attention. We will help define its scope, evidence, handoff, and review points."
            linkId="cta-blog-final-bookcall"
            headingIdValue={headingId(ctaHeading)}
          />
        </article>

        <aside className={`${styles.sidebar} ${styles.blogSidebar} article-sidebar owner-full-height-sidebar`} aria-label="Article navigation and consultation" data-article-sidebar>
          <ArticleToc items={tocItems} className={styles.tocCard} showBackToTop={false} />
          <div className={styles.sidebarCta}>
            <p className={styles.railLabel}>Working session</p>
            <h2>Make one recurring workflow reviewable.</h2>
            <p>Start with the queue, source material, expected output, and accountable reviewer.</p>
            <Link id="cta-blog-sidebar-schedulecall" className={styles.button} href="/contact-us" data-sidebar-cta>
              Book a free consultation
            </Link>
          </div>
          {related.length > 0 && (
            <div className={styles.relatedCard}>
              <p className={styles.railLabel}>Continue reading</p>
              <ul className={styles.relatedList}>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/${item.slug}`}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
