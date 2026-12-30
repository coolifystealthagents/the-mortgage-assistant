import { site } from './site';
import type { BlogPost, ResearchPost } from './types';
import { november02BlogPosts } from './november02-blog';
import { november03BlogPosts } from './november03-blog';
import { november04BlogPosts } from './november04-blog';
import { november06BlogPosts } from './november06-blog';
import { november11BlogPosts } from './november11-blog';
import { november10BlogPosts } from './november10-blog';
import { november09BlogPosts } from './november09-blog';
import { november12BlogPosts } from './november12-blog';
import { november16BlogPosts } from './november16-blog';
import { november17BlogPosts } from './november17-blog';
import { november18BlogPosts } from './november18-blog';
import { november19BlogPosts } from './november19-blog';
import { november20BlogPosts } from './november20-blog';
import { november21BlogPosts } from './november21-blog';
import { november22BlogPosts } from './november22-blog';
import { november23BlogPosts } from './november23-blog';
import { november24BlogPosts } from './november24-blog';
import { november08BlogPosts } from './november08-blog';
import { november07BlogPosts } from './november07-blog';
import { november05BlogPosts } from './november05-blog';
import { november01BlogPosts } from './november01-blog';
import { december15BlogPosts } from './december15-blog';
import { december16BlogPosts } from './december16-blog';
import { december17BlogPosts } from './december17-blog';
import { december30BlogPosts } from './december30-blog';
import { december29BlogPosts } from './december29-blog';
import { november02ResearchPosts } from './november02-research';
import { november03ResearchPosts } from './november03-research';
import { november04ResearchPosts } from './november04-research';
import { november06ResearchPosts } from './november06-research';
import { november11ResearchPosts } from './november11-research';
import { november10ResearchPosts } from './november10-research';
import { november09ResearchPosts } from './november09-research';
import { november12ResearchPosts } from './november12-research';
import { november16ResearchPosts } from './november16-research';
import { november17ResearchPosts } from './november17-research';
import { november18ResearchPosts } from './november18-research';
import { november19ResearchPosts } from './november19-research';
import { november20ResearchPosts } from './november20-research';
import { november21ResearchPosts } from './november21-research';
import { november22ResearchPosts } from './november22-research';
import { november23ResearchPosts } from './november23-research';
import { november24ResearchPosts } from './november24-research';
import { november08ResearchPosts } from './november08-research';
import { november07ResearchPosts } from './november07-research';
import { november05ResearchPosts } from './november05-research';
import { november01ResearchPosts } from './november01-research';
import { october12BlogPosts } from './october12BlogPosts';
import { october12ResearchPosts } from './october12ResearchPosts';
import { october13BlogPosts } from './october13BlogPosts';
import { october13ResearchPosts } from './october13ResearchPosts';
import { october22BlogBatch, october22ResearchBatch } from './october22Batch';
import { october26BlogBatch } from './october26Blog';
import { october27BlogBatch } from './october27Blog';
import { october28BlogBatch } from './october28Blog';
import { october26ResearchBatch } from './october26Research';
import { october27ResearchBatch } from './october27Research';
import { october28ResearchBatch } from './october28Research';
import { october25BlogBatch } from './october25Blog';
import { october25ResearchBatch } from './october25Research';

const existingBlogPosts: BlogPost[] = [





];
const existingResearchPosts: ResearchPost[] = [




















];

export const blogPosts: BlogPost[] = [...december30BlogPosts, ...december29BlogPosts, ...december17BlogPosts, ...december16BlogPosts, ...december15BlogPosts, ...november11BlogPosts, ...november10BlogPosts, ...november09BlogPosts, ...november12BlogPosts, ...november16BlogPosts, ...november17BlogPosts, ...november18BlogPosts, ...november19BlogPosts, ...november20BlogPosts, ...november24BlogPosts, ...november23BlogPosts, ...november22BlogPosts, ...november21BlogPosts, ...november08BlogPosts, ...november07BlogPosts, ...november06BlogPosts, ...november05BlogPosts, ...november04BlogPosts, ...november03BlogPosts, ...november02BlogPosts, ...october28BlogBatch, ...october27BlogBatch, ...october26BlogBatch, ...october25BlogBatch, ...october22BlogBatch, ...october13BlogPosts, ...october12BlogPosts, ...existingBlogPosts];
export const researchPosts: ResearchPost[] = [...november11ResearchPosts, ...november10ResearchPosts, ...november09ResearchPosts, ...november12ResearchPosts, ...november16ResearchPosts, ...november17ResearchPosts, ...november18ResearchPosts, ...november19ResearchPosts, ...november20ResearchPosts, ...november24ResearchPosts, ...november23ResearchPosts, ...november22ResearchPosts, ...november21ResearchPosts, ...november08ResearchPosts, ...november07ResearchPosts, ...november06ResearchPosts, ...november05ResearchPosts, ...november04ResearchPosts, ...november03ResearchPosts, ...november02ResearchPosts, ...october28ResearchBatch, ...october27ResearchBatch, ...october26ResearchBatch, ...october25ResearchBatch, ...october22ResearchBatch, ...october13ResearchPosts, ...october12ResearchPosts, ...existingResearchPosts];

export const nav = [
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/research', label: 'Research' },
  { href: '/contact-us', label: 'Contact' }
];

export function serviceBySlug(slug: string) { return site.services.find((service) => service.slug === slug); }
export function blogBySlug(slug: string) { return blogPosts.find((post) => post.slug === slug); }
export function researchBySlug(slug: string) { return researchPosts.find((post) => post.slug === slug); }
