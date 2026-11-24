import type { Metadata } from 'next';
import { researchPosts } from '@/lib/content';
import { FilteredEditorialIndex } from '@/components/editorial/FilteredEditorialIndex';
import styles from '@/app/blog/editorial.module.css';

export const metadata: Metadata = {
  title: 'Mortgage Operations Research',
  description: 'Source-led operational briefs for mortgage leaders reviewing evidence, controls, and specialist support roles.',
  alternates: { canonical: '/research' },
};

const clusters = [...new Set(researchPosts.map((post) => post.cluster))].sort((a, b) => a.localeCompare(b));

export default function ResearchPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>The evidence desk · Research library</p>
          <h1>Evidence for better operating decisions.</h1>
          <p className={styles.deck}>
            Source-led briefs that connect public guidance with practical review questions for mortgage workflows, controls, and handoffs.
          </p>
        </div>
      </header>

      <FilteredEditorialIndex
        categories={clusters}
        kind="research brief"
        posts={researchPosts.map((post) => ({
          slug: post.slug,
          title: post.title,
          category: post.cluster,
          summary: post.summary,
          publishedAt: post.publishedAt,
          thumbnail: post.thumbnail,
        }))}
      />
    </main>
  );
}
