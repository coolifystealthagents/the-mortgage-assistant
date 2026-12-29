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
  if (!researchPosts.length) return <><main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/mortgage-processing-meetings-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(33, 24, 22);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/mortgage-processing-meetings-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Mortgage processing meetings: 79.9% of loan clerks and interviewers meet face to face daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-parts-of-a-loan-file-need-a-second-read-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(33, 24, 22);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-parts-of-a-loan-file-need-a-second-read-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which parts of a loan file need a second read?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div style={{maxWidth:1080,margin:"0 auto",padding:"60px 5% 0"}}><h1 style={{fontSize:"clamp(34px,5vw,56px)",lineHeight:1.17}}>Research</h1><p style={{marginTop:18,fontSize:18,lineHeight:1.6}}>We checked 7 job ads in the US. We found “compliance” in 4 and “pipeline” in 3. Here is what those words can tell us about the work.</p></div><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/mortgage-operations-efficiency-metrics\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(111, 37, 40);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/mortgage-operations-efficiency-metrics.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which measures appear in mortgage operations jobs?</strong><span>Read the study &rarr;</span></span></a></div>"}} /></main></>;
return (
    <main className={styles.page}><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/mortgage-processing-meetings-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(33, 24, 22);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/mortgage-processing-meetings-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Mortgage processing meetings: 79.9% of loan clerks and interviewers meet face to face daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/which-parts-of-a-loan-file-need-a-second-read-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(33, 24, 22);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/which-parts-of-a-loan-file-need-a-second-read-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which parts of a loan file need a second read?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/mortgage-operations-efficiency-metrics\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(111, 37, 40);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/mortgage-operations-efficiency-metrics.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:newsreader, Georgia, serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Which measures appear in mortgage operations jobs?</strong><span>Read the study &rarr;</span></span></a></div>"}} />
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>The evidence desk · Research library</p>
          <h1>Evidence for better operating decisions.</h1>
          <p className={styles.deck}>
            Source-led briefs that connect public guidance with practical review questions for mortgage workflows, controls, and handoffs.
          </p>
        </div>
        <figure className={`${styles.heroImage} ${styles.researchHeroImage}`}>
          <picture>
            <source
              type="image/webp"
              srcSet="/images/mortgage/editorial/research-pipeline-480.webp 480w, /images/mortgage/editorial/research-pipeline-960.webp 960w, /images/mortgage/editorial/research-pipeline-1440.webp 1440w"
              sizes="(max-width: 720px) calc(100vw - 2.5rem), (max-width: 1100px) 44vw, 560px"
            />
            <img src="/images/mortgage/services/crm-pipeline-support.jpg" alt="Mortgage operations analyst reviewing an abstract pipeline report and a paper checklist at a workstation" width={1536} height={1024} loading="eager" fetchPriority="high" decoding="async" />
          </picture>
        </figure>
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
