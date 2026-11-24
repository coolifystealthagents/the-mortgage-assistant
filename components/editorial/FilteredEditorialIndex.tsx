'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { filterEditorialPosts } from '@/lib/editorial-filter.mjs';
import styles from '@/app/blog/editorial.module.css';

export type FilteredEditorialPost = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  publishedAt: string;
  readTime?: string;
  thumbnail?: string;
};

export function FilteredEditorialIndex({
  posts,
  categories,
  kind,
}: {
  posts: FilteredEditorialPost[];
  categories: string[];
  kind: 'article' | 'research brief';
}) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredPosts = filterEditorialPosts(posts, activeCategory);
  const pluralKind = kind === 'article' ? 'articles' : 'research briefs';

  return (
    <section className={styles.indexWrap} aria-label={`Published ${pluralKind}`}>
      <div className={styles.filterGroup} role="group" aria-label={`Browse ${pluralKind} by category`}>
        <button
          className={`${styles.filterButton}${activeCategory === null ? ` ${styles.filterButtonActive}` : ''}`}
          type="button"
          aria-pressed={activeCategory === null}
          onClick={() => setActiveCategory(null)}
        >
          All <span>{posts.length}</span>
        </button>
        {categories.map((category) => {
          const count = posts.filter((post) => post.category === category).length;
          const active = activeCategory === category;
          return (
            <button
              className={`${styles.filterButton}${active ? ` ${styles.filterButtonActive}` : ''}`}
              type="button"
              aria-pressed={active}
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <p className={styles.filterStatus} aria-live="polite" aria-atomic="true">
        Showing {filteredPosts.length} {filteredPosts.length === 1 ? kind : pluralKind}
        {activeCategory ? ` in ${activeCategory}` : ''}
      </p>

      {filteredPosts.length > 0 ? (
        <div className={styles.cardGrid}>
          {filteredPosts.map((post) => (
            <Link className={styles.card} href={`/${kind === 'article' ? 'blog' : 'research'}/${post.slug}`} key={post.slug}>
              {post.thumbnail && (
                <Image
                  className={styles.cardImage}
                  src={post.thumbnail}
                  alt={`${kind === 'article' ? 'Editorial cover' : 'Research brief cover'} for “${post.title}”`}
                  width={1200}
                  height={630}
                />
              )}
              <p className={styles.folio}>{post.category}</p>
              <h2>{post.title}</h2>
              <p>{post.summary}</p>
              <p className={styles.cardMeta}>
                Published <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                {post.readTime ? ` · ${post.readTime}` : ''}
              </p>
              <span className={styles.cardAction}>
                {kind === 'article' ? 'Read' : 'Review'} “{post.title}”
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.emptyState} role="status">
          <h2>No {pluralKind} found</h2>
          <p>There are no published {pluralKind} in this category yet.</p>
          <button className={styles.resetButton} type="button" onClick={() => setActiveCategory(null)}>
            Show all {pluralKind}
          </button>
        </div>
      )}
    </section>
  );
}
