/* ==========================================================================
   Structured Portfolio Data — Rehman Ali Tech
   Editorial Software Studio | Gujranwala, Punjab, Pakistan
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali Tech',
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
    id: 'client-portal',
    name: 'Tax & Legal Practice ERP Portal',
    category: 'ERP & Legal Tech',
    filterKey: 'erp',
    image: './assets/portal-ui.webp',
    imageAlt: 'Tax and Legal Practice ERP Portal interface showing compliance overview, cause lists, and document vault',
    tagline: 'Centralizing manual case diaries, daily cause lists, hearing schedules, and client tax compliance records with role-based permissions.',
    problem:
      'Legal chambers and tax advisory firms relied on scattered physical diaries, spreadsheets, and chat messages to track daily hearings, filing deadlines, and client records—leading to missed follow-ups and limited partner visibility.',
    solution:
      'Engineered a unified practice management ERP featuring automated digital cause lists, centralized case and court logs, client tax compliance trackers, granular role permissions (partners, associates, clerks), and an organized document vault.',
    impact:
      'Replaced fragmented diaries with a single real-time command center so partners have live visibility across every active file while staff cut daily coordination overhead.',
    stack: ['React', 'Next.js', 'Firebase', 'Tailwind CSS', 'Role-Based Auth']
  },
  {
    id: 'ops-dashboard',
    name: 'FBR Digital Invoicing & Cloud POS',
    category: 'POS & Dashboards',
    filterKey: 'pos',
    image: './assets/invoicing-ui.webp',
    imageAlt: 'FBR Digital Invoicing and Cloud POS dashboard showing itemized billing, client ledgers, and PDF export',
    tagline: 'PRAL electronic invoicing integration, automated sales tax splits, real-time inventory ledgers, and instant branded PDF billing.',
    problem:
      'Commercial billing teams depended on manual multi-tab spreadsheets where sales tax calculation errors, missing invoice sequences, and slow reconciliation delayed receivables and complicated FBR compliance.',
    solution:
      'Built a fast browser-based invoicing and POS dashboard with PRAL/FBR digital invoicing hooks, one-click itemized PDF invoices, automated withholding and sales tax calculations, live inventory sync, and paid/overdue client ledgers.',
    impact:
      'Eliminated spreadsheet calculation errors, accelerated invoice generation from hours to seconds, and delivered audit-ready ledgers accessible from desktop and mobile.',
    stack: ['React', 'Firebase', 'PRAL / FBR API', 'PDF Engine', 'Tailwind CSS']
  },
  {
    id: 'doc-pipeline',
    name: 'Automated Reporting & Sheets Pipeline',
    category: 'POS & Dashboards',
    filterKey: 'pos',
    image: './assets/pipeline-ui.webp',
    imageAlt: 'Automated Reporting and Google Sheets Pipeline showing data intake, PDF report builder, and WhatsApp/email delivery',
    tagline: 'Turning slow spreadsheet routines into automated Google Apps Script pipelines with scheduled PDF reports and WhatsApp/email alerts.',
    problem:
      'Operations teams spent hours every week copying raw figures across Google Sheets, formatting client PDFs by hand, and manually messaging clients for approvals and status updates.',
    solution:
      'Created an automated data pipeline combining Google Cloud / Apps Script with structured web forms, multi-step approval routing, templated PDF generation, and automated client delivery notifications.',
    impact:
      'Converted repetitive back-office formatting into a reliable one-click workflow with consistent reporting quality and faster client turnaround.',
    stack: ['Google Apps Script', 'Google Cloud', 'REST APIs', 'PDF Automation', 'WhatsApp Alerts']
  },
  {
    id: 'service-suite',
    name: 'Commercial Corporate Web Platform',
    category: 'Web Platforms',
    filterKey: 'web',
    image: './assets/website-ui.webp',
    imageAlt: 'Commercial corporate web platform and structured client intake system interface',
    tagline: 'High-speed editorial corporate web presence engineered for technical SEO discoverability, authority, and structured lead capture.',
    problem:
      'Outdated corporate templates obscured core commercial capabilities, loaded slowly on mobile networks, and created friction before B2B buyers could request a quote.',
    solution:
      'Designed and shipped a fast, responsive corporate platform with crisp split-grid editorial hierarchy, structured JSON-LD SEO architecture, instant client intake routing, and a scalable foundation ready for future client portals.',
    impact:
      'Established immediate commercial credibility on every screen size with a frictionless path from first search visit to qualified project inquiry.',
    stack: ['Next.js', 'Tailwind CSS', 'Vercel', 'Technical SEO', 'Client Intake']
  }
];
