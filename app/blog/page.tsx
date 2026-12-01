import type { Metadata } from 'next';
import { blogPosts } from '@/lib/content';
import { FilteredEditorialIndex } from '@/components/editorial/FilteredEditorialIndex';
import styles from './editorial.module.css';

export const metadata: Metadata = {
  title: 'Mortgage Operations Blog',
  description: 'Practical field notes for mortgage teams designing clear roles, controlled handoffs, and reviewable support workflows.',
  alternates: { canonical: '/blog' },
};

const categories = [...new Set(blogPosts.map((post) => post.category))].sort((a, b) => a.localeCompare(b));

export default function BlogPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>The operations ledger · Field notes</p>
          <h1>Clearer roles. Better handoffs.</h1>
          <p className={styles.deck}>
            Practical guides for mortgage owners and managers who want to delegate recurring work without losing visibility, evidence, or decision control.
          </p>
        </div>
        <figure className={`${styles.heroImage} ${styles.blogHeroImage}`}>
          <picture>
            <source
              type="image/webp"
              srcSet="/images/mortgage/editorial/blog-handoff-480.webp 480w, /images/mortgage/editorial/blog-handoff-960.webp 960w, /images/mortgage/editorial/blog-handoff-1440.webp 1440w"
              sizes="(max-width: 720px) calc(100vw - 2.5rem), (max-width: 1100px) 44vw, 560px"
            />
            <img src="/images/mortgage/heroes/services-workflow.jpg" alt="Mortgage operations colleagues coordinating a neutral file handoff around a conference table" width={1672} height={941} loading="eager" fetchPriority="high" decoding="async" />
          </picture>
        </figure>
      </header>

      <FilteredEditorialIndex
        categories={categories}
        kind="article"
        posts={blogPosts.map((post) => ({
          slug: post.slug,
          title: post.title,
          category: post.category,
          summary: post.description,
          publishedAt: post.publishedAt,
          readTime: post.readTime,
          thumbnail: post.thumbnail,
        }))}
      />
    </main>
  );
}
