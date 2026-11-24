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
