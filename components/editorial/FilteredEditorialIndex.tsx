'use client';

import { useEffect, useState } from 'react';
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

const PAGE_SIZE = 12;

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
  const [currentPage, setCurrentPage] = useState(1);
  const filteredPosts = filterEditorialPosts(posts, activeCategory);
  const pluralKind = kind === 'article' ? 'articles' : 'research briefs';
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const firstResult = filteredPosts.length ? (safePage - 1) * PAGE_SIZE + 1 : 0;
  const lastResult = Math.min(safePage * PAGE_SIZE, filteredPosts.length);
  const pagePosts = filteredPosts.slice(firstResult - 1, lastResult);

  useEffect(() => {
    const syncStateFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const category = params.get('category');
      const requestedPage = Number.parseInt(params.get('page') ?? '1', 10);
      setActiveCategory(category && categories.includes(category) ? category : null);
      setCurrentPage(Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1);
    };

    syncStateFromUrl();
    window.addEventListener('popstate', syncStateFromUrl);
    return () => window.removeEventListener('popstate', syncStateFromUrl);
  }, [categories]);

  const updateUrl = (category: string | null, page: number) => {
    const url = new URL(window.location.href);
    if (category) url.searchParams.set('category', category);
    else url.searchParams.delete('category');
    if (page > 1) url.searchParams.set('page', String(page));
    else url.searchParams.delete('page');
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setActiveCategory(category);
    setCurrentPage(page);
  };

  return (
    <section className={styles.indexWrap} aria-label={`Published ${pluralKind}`}>
      <div className={styles.filterGroup} role="group" aria-label={`Browse ${pluralKind} by category`}>
        <button
          className={`${styles.filterButton}${activeCategory === null ? ` ${styles.filterButtonActive}` : ''}`}
          type="button"
          aria-pressed={activeCategory === null}
          onClick={() => updateUrl(null, 1)}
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
              onClick={() => updateUrl(category, 1)}
            >
              {category} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <p className={styles.filterStatus} aria-live="polite" aria-atomic="true">
        {filteredPosts.length ? `Showing ${firstResult} to ${lastResult} of ${filteredPosts.length}` : 'Showing 0'} {filteredPosts.length === 1 ? kind : pluralKind}
        {activeCategory ? ` in ${activeCategory}` : ''}
      </p>

      {filteredPosts.length > 0 ? (
        <div className={styles.cardGrid}>
          {pagePosts.map((post) => (
            <Link className={styles.card} href={`/${kind === 'article' ? 'blog' : 'research'}/${post.slug}`} key={post.slug}>
              {post.thumbnail && (
                <Image
                  className={styles.cardImage}
                  src={post.thumbnail}
                  alt={`${kind === 'article' ? 'Editorial cover' : 'Research brief cover'} for “${post.title}”`}
                  width={1200}
                  height={630}
                  sizes="(max-width: 720px) 100vw, 590px"
                  loading="lazy"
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
          <button className={styles.resetButton} type="button" onClick={() => updateUrl(null, 1)}>
            Show all {pluralKind}
          </button>
        </div>
      )}

      {totalPages > 1 && <nav className={styles.pagination} aria-label={`Pages of ${pluralKind}`}>
        <button
          className={styles.paginationButton}
          type="button"
          onClick={() => updateUrl(activeCategory, safePage - 1)}
          disabled={safePage <= 1}
        >
          Previous
        </button>
        <span className={styles.paginationStatus} aria-live="polite">Page {safePage} of {totalPages}</span>
        <button
          className={styles.paginationButton}
          type="button"
          onClick={() => updateUrl(activeCategory, safePage + 1)}
          disabled={safePage >= totalPages}
        >
          Next
        </button>
      </nav>}
    </section>
  );
}
