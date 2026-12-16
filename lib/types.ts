export type ServiceLink = { title: string; href: string };
export type ServiceFaq = { question: string; answer: string };
export type LaunchStep = { title: string; detail: string };

export type Service = {
  slug: string;
  name: string;
  short: string;
  outcome: string;
  problem: string;
  image: string;
  imageAlt: string;
  idealFor: string[];
  scenarios: { title: string; detail: string }[];
  tasks: string[];
  clientInputs: string[];
  outputs: string[];
  qualityControls: string[];
  boundaries: string[];
  launchSteps: LaunchStep[];
  faq: ServiceFaq[];
  relatedRoles: string[];
  relatedContent: ServiceLink[];
};

export type ContentTable = { title: string; columns: string[]; rows: string[][] };
export type ContentSection = { heading: string; paragraphs: string[]; table?: ContentTable };
export type BlogPost = { slug: string; title: string; description: string; category: string; publishedAt: string; readTime: string; thumbnail?: string; sections: ContentSection[]; faq: { q: string; a: string }[]; internalService: string; internalSibling: string; source: { label: string; url: string } };
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; thumbnail?: string; finding: string; sections?: ContentSection[]; sources: { label: string; url: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
