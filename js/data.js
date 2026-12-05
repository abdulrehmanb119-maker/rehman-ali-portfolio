/* ==========================================================================
   Structured Portfolio Data — Rehman Ali Tech
   Editorial Software Studio | Gujranwala, Punjab, Pakistan
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali Tech',
  founder: 'Rehman Ali',
  location: 'Gujranwala, Punjab, Pakistan',
  email: 'abdulrehmanb119@gmail.com',
  phone: '0325-2951875',
  phoneHref: 'tel:+923252951875',
  whatsapp: 'https://wa.me/923252951875',
  github: 'https://github.com/abdulrehmanb119-maker'
};

// Optional: Paste your free Web3Forms access key (https://web3forms.com) below
// for background email delivery. When left blank, submissions safely open a
// pre-filled WhatsApp and email handoff so no inquiry is ever lost.
export const CONTACT_CONFIG = {
  web3formsAccessKey: ''
};

export const PROJECTS = [
  {
    id: 'service-suite',
    name: 'Commercial Brand Platform & SaaS Portal',
    category: 'Websites & SaaS',
    filterKey: 'websites-saas',
    image: './assets/website-ui.webp',
    imageAlt: 'Commercial corporate web platform and SaaS onboarding portal interface',
    tagline: 'High-converting corporate editorial web presence paired with multi-tenant SaaS client onboarding and technical SEO.',
    problem:
      'Outdated templates hid core software capabilities, loaded sluggishly over mobile networks, and lacked structured account onboarding for incoming B2B clients.',
    solution:
      'Designed and shipped a fast, responsive Next.js commercial platform with editorial split-grid hierarchy, JSON-LD SEO schema, role-based workspace provisioning, and instant lead qualification.',
    impact:
      'Delivered sub-second mobile page loads, higher qualified commercial inquiries, and a unified portal entry point for recurring clients.',
    stack: ['Next.js', 'React', 'Vercel', 'Technical SEO', 'RBAC Auth']
  },
  {
    id: 'ai-workflow-suite',
    name: 'AI Document Parsing & Smart Support Assistant',
    category: 'AI & Automation',
    filterKey: 'ai-automation',
    image: './assets/pipeline-ui.webp',
    imageAlt: 'AI document extraction pipeline and automated support routing console',
    tagline: 'Intelligent document parsing, automated data validation, and AI-assisted client support synced directly into operational cloud tables.',
    problem:
      'Operations staff spent hours manually re-keying incoming supplier invoices, PDF purchase orders, and repetitive support queries across spreadsheets and messaging apps.',
    solution:
      'Built an AI-powered intake workflow that extracts structured line items, taxes, and customer entities from uploaded PDFs/images, routes exceptions for review, and triggers smart responses.',
    impact:
      'Reduced manual document entry overhead by over 75% while giving customer teams structured, searchable records within seconds of upload.',
    stack: ['AI LLM APIs', 'Next.js', 'Firebase', 'OCR Pipeline', 'Webhooks']
  },
  {
    id: 'ops-dashboard',
    name: 'Executive Analytics & Cloud POS (FBR/PRAL Ready)',
    category: 'Dashboards & POS',
    filterKey: 'dashboards-pos',
    image: './assets/invoicing-ui.webp',
    imageAlt: 'Executive revenue dashboard, Cloud POS, and FBR digital invoicing billing terminal',
    tagline: 'Multi-branch retail and wholesale Cloud POS featuring live margin dashboards, stock alerts, PDF billing, and FBR/PRAL digital invoicing compatibility.',
    problem:
      'Growing trading and retail businesses relied on disconnected counters and error-prone spreadsheets that delayed daily profit visibility, stock reordering, and tax compliance.',
    solution:
      'Engineered a browser-based Cloud POS and executive KPI dashboard with real-time branch reporting, barcode checkout, customer ledgers, branded PDFs, and seamless FBR/PRAL invoice syncing.',
    impact:
      'Eliminated calculation errors, gave leadership live branch-level margin visibility from desktop or mobile, and sped up counter checkout and digital tax reporting.',
    stack: ['React', 'Firebase', 'PRAL / FBR API', 'PDF Engine', 'Tailwind CSS']
  },
  {
    id: 'b2b-commerce-portal',
    name: 'B2B E-Commerce Storefront & Order Portal',
    category: 'Websites & SaaS',
    filterKey: 'websites-saas',
    image: './assets/website-ui.webp',
    imageAlt: 'B2B e-commerce catalog, tier pricing, and self-service wholesale order portal',
    tagline: 'Custom B2B storefront and self-service distributor dashboard with tiered wholesale pricing, credit limits, and live shipment status.',
    problem:
      'Distributors placed bulk orders over scattered voice notes and PDF price lists, creating pricing mistakes, stock conflicts, and delayed invoice follow-ups.',
    solution:
      'Created a dedicated web storefront and client dashboard where approved buyers browse live catalog stock, view account-specific pricing tiers, place repeat orders, and download statements.',
    impact:
      'Enabled 24/7 self-service ordering across regional buyers and cut order-confirmation back-and-forth across sales desks.',
    stack: ['Next.js', 'React', 'Cloud Database', 'Client Portal', 'Stripe / Local Gateways']
  },
  {
    id: 'doc-pipeline',
    name: 'Workflow & WhatsApp Reporting Pipeline',
    category: 'AI & Automation',
    filterKey: 'ai-automation',
    image: './assets/pipeline-ui.webp',
    imageAlt: 'Automated workflow and Google Apps Script PDF and WhatsApp reporting pipeline',
    tagline: 'Connecting cloud databases, web intake forms, Google Apps Script, automated PDF reports, and instant WhatsApp/email client notifications.',
    problem:
      'Back-office teams repeated manual copy-paste routines weekly across Google Sheets, hand-formatted PDF summaries, and chased approvals through chat.',
    solution:
      'Architected an end-to-end automation pipeline linking structured web forms with Apps Script / webhook workers for scheduled PDF generation, multi-step approvals, and WhatsApp alerts.',
    impact:
      'Converted hours of repetitive weekly administration into zero-touch scheduled execution with consistent branded client reporting.',
    stack: ['Google Apps Script', 'Google Cloud', 'REST APIs', 'PDF Automation', 'WhatsApp Alerts']
  },
  {
    id: 'client-portal',
    name: 'Enterprise Tax & Legal Practice ERP',
    category: 'Enterprise & Legal ERP',
    filterKey: 'enterprise-erp',
    image: './assets/portal-ui.webp',
    imageAlt: 'Enterprise tax and legal practice ERP interface showing compliance overview and document vault',
    tagline: 'Internal operations ERP centralizing case diaries, digital cause lists, filing deadlines, staff RBAC permissions, and encrypted client document vaults.',
    problem:
      'Advisory firms and multi-partner chambers struggled with physical diaries, scattered folders, and fragmented Excel sheets—causing coordination bottlenecks and limited oversight.',
    solution:
      'Built a tailored enterprise practice ERP uniting daily cause lists, automated tax filing trackers, partner/associate/clerk role permissions, billing logs, and an encrypted client vault.',
    impact:
      'Replaced manual office diaries with a real-time cloud command center offering full partner accountability and instant file retrieval.',
    stack: ['React', 'Next.js', 'Firebase', 'Role-Based Auth', 'Tailwind CSS']
  }
];
