import type { BlogPost } from './types';

export const december15BlogPosts: readonly BlogPost[] = [
  {
    slug: 'processing-mortgage-loan',
    title: 'Processing Mortgage Loan',
    description:
      'A comprehensive guide outlining the essential steps involved in mortgage loan processing and the role of loan processors in facilitating successful loan applications.',
    category: 'Mortgage workflow',
    publishedAt: '2026-12-15',
    readTime: '4 min read',
    thumbnail: '/thumbnails/december-15/themortgageassistant-processing-mortgage-loan.png',
    sections: [
      {
        heading: 'Introduction to Mortgage Loan Processing',
        paragraphs: [
          'A home loan moves through many hands before closing. A loan processor handles one key stage. That stage is called processing.',
          'Processing comes before underwriting. A lender decides in underwriting whether to say yes. Processing gets the facts ready for that call.',
          'This guide walks through five steps in a usual loan workflow. It shows what a loan processor does and how you can help. Your lender may do things its own way.',
        ],
      },
      {
        heading: 'Step 1: Loan Application Submission',
        paragraphs: [
          'Your loan request starts with your basic facts. You share your name, income, and cash on hand. You also name the home you want to buy.',
          'A loan officer types these facts into the system. The file gets a start date.',
          'The file also gets a list of open tasks. A worker may check the first draft for gaps.',
          'Fill in each field and keep a copy. A clean first form saves time later. Tell your loan team right away if your facts change.',
        ],
      },
      {
        heading: 'Step 2: Document Collection and Verification',
        paragraphs: [
          'Next, you send papers that back up your facts. Common items are pay stubs and bank statements. You may also send tax forms and a photo ID.',
          'The list depends on your loan type and income. The worker compares each paper to the loan form. They check names, dates, and amounts.',
          'They also look for pages that are missing or out of date. If two pages don\'t match, they ask you to explain. Send clear, full pages and answer requests fast.',
          'Give each file a plain name, like June bank statement. Use the same name on each form.',
          'A simple name helps the worker find each page. It cuts repeat requests too.',
        ],
      },
      {
        heading: 'Step 3: Loan Processor Responsibilities',
        paragraphs: [
          'A loan processor keeps the file neat and moving. The US Labor Department runs O*NET. Its site lists tasks like checking loan forms and closing papers.',
          'The job also means asking for records and watching dates. Workers update the file as new pages come in.',
          'A worker doesn\'t decide if the loan is approved. That call stays with the lender and underwriter.',
          'Use one checklist for each file. Write down who asked for each item and when it came in. A short note can stop a second request later.',
        ],
      },
      {
        heading: 'Step 4: Communication with Underwriting and Review Teams',
        paragraphs: [
          'The file is now ready for the review team. They check the facts and may ask for more proof.',
          'The worker shares those asks with you. They track your answers too.',
          'Clear news keeps the loan from stalling. The worker tells you what is due and when. They also tell the review team when new pages come in.',
          'Need help with the service handoff? See our [loan file coordination service](/services/loan-file-coordination). It covers paper intake and keeps notes ready for review.',
          'The lender still makes the final credit call. Keep one thread or portal for updates. Send new pages as soon as you get them.',
          'Ask for a clear next step if a note is vague. Good notes help you and the review team move the file.',
        ],
      },
      {
        heading: 'Step 5: Finalizing the Loan and Closing Process',
        paragraphs: [
          'The review team says yes. The team then gets closing papers ready.',
          'The lender must give you a Closing Disclosure. It must arrive three business days before closing.',
          'The CFPB says the form lists your loan terms and costs. Check the names, loan amount, rate, and fees. Match them to your Loan Estimate.',
          'Ask about a surprise before you sign. The worker helps clear last-minute items. They make sure the file is ready to close.',
          'At closing, you sign the last papers. You also pay your closing costs.',
          'After that, the loan is funded and recorded. Keep copies of the signed papers.',
        ],
      },
    ],
    faq: [
      {
        q: 'What are the key responsibilities of a loan processor?',
        a: 'A loan processor collects and verifies documents, coordinates communication between parties, and ensures the loan file is complete for underwriting.',
      },
      {
        q: 'How long does the mortgage loan processing typically take?',
        a: 'Processing time varies but generally takes several weeks depending on document completeness and lender requirements.',
      },
    ],
    internalService: '/services/loan-file-coordination',
    internalSibling:
      '/blog/themortgageassistant-map-the-loan-file-coordination-decision-to-one-accountable-owner-2026-11-01',
    source: {
      label: 'Consumer Financial Protection Bureau',
      url: 'https://www.consumerfinance.gov/owning-a-home/closing-disclosure/',
    },
  },
];
