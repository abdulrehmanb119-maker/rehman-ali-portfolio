/* ==========================================================================
   Structured Portfolio Data — Rehman Ali Tech
   Commercial B2B Software Positioning: Custom Business Dashboards,
   Tax & Law Firm ERP Software, Digital Invoicing, Automation & Websites.
   Zero third-party branding.
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali Tech',
  role: 'Custom Business Software, ERP & Automation',
  email: 'abdulrehmanb119@gmail.com',
  phone: '0325-2951875',
  phoneHref: 'tel:+923252951875',
  whatsapp: 'https://wa.me/923252951875'
};

// Optional: Paste your Web3Forms access key below for background email delivery.
// When left blank, form submissions safely open a pre-filled WhatsApp & email
// inquiry handoff so no client message is ever lost.
export const CONTACT_CONFIG = {
  web3formsAccessKey: ''
};

export const PROJECTS = [
  {
    id: 'client-portal',
    name: 'Legal & Tax Practice ERP Portal',
    category: 'ERP & Portals',
    filterKey: 'portals',
    year: 'Flagship',
    image: './assets/portal-ui.webp',
    imageAlt: 'Legal and Tax Practice ERP Portal interface showing compliance overview, hearing schedules, and document vault',
    tagline: 'Centralizing case diaries, daily cause lists, hearing schedules, and client tax compliance records in one secure portal',
    summary:
      'Purpose-built practice management ERP engineered for legal chambers, corporate law firms, and tax advisory teams with role-based permissions and encrypted client archives.',
    metrics: [
      { value: 'Role-Based', label: 'Partners, associates & clerks' },
      { value: 'Automated', label: 'Cause lists & deadlines' },
      { value: 'Centralized', label: 'Client document vault' }
    ],
    architecture: [
      { name: 'Role Access', sub: 'Staff Permissions' },
      { name: 'Cause Lists', sub: 'Hearing Schedules' },
      { name: 'Tax Tracker', sub: 'Filing Deadlines' },
      { name: 'Client Vault', sub: 'Secure Archives' }
    ],
    problem:
      'Legal chambers and tax advisory teams relied on scattered physical diaries, disconnected spreadsheets, and chat threads to track daily hearings, filing deadlines, and client records—causing missed follow-ups and slow partner oversight.',
    built:
      'Engineered a unified practice ERP portal featuring automated digital cause lists, centralized case and court logs, client tax compliance trackers, granular staff access controls (partners, associates, clerks), and an organized document vault.',
    outcome:
      'Replaced fragmented manual diaries with one authoritative command center—giving partners live visibility across every active matter, eliminating missed compliance dates, and cutting daily administrative coordination time.',
    stack: ['Role-Based Access', 'Digital Cause Lists', 'Compliance Tracker', 'Document Vault', 'Audit Logs']
  },
  {
    id: 'ops-dashboard',
    name: 'Automated Digital Invoicing & Ledger System',
    category: 'Invoicing & Dashboards',
    filterKey: 'platforms',
    year: 'Flagship',
    image: './assets/invoicing-ui.webp',
    imageAlt: 'Automated Digital Invoicing and Ledger System interface showing itemized billing, client ledgers, and PDF export',
    tagline: 'Replacing error-prone manual spreadsheets with automated tax calculations, instant branded PDF invoicing, and live payment tracking',
    summary:
      'Audit-ready billing and ledger platform engineered to automate itemized invoicing, withholding tax splits, payment status tracking, and reconciliation reporting.',
    metrics: [
      { value: 'Audit-Ready', label: 'Live client ledgers' },
      { value: 'Automated', label: 'Tax & withholding splits' },
      { value: 'One-Click', label: 'Branded PDF invoices' }
    ],
    architecture: [
      { name: 'Invoice Engine', sub: 'Itemized Billing' },
      { name: 'Tax Logic', sub: 'Auto Withholding' },
      { name: 'Client Ledger', sub: 'Paid / Overdue' },
      { name: 'PDF & Export', sub: 'Audit Reports' }
    ],
    problem:
      'Billing teams depended on fragile multi-tab spreadsheets where manual tax formulas, duplicate invoice numbers, and delayed reconciliation created costly errors and slowed down receivables collection.',
    built:
      'Delivered a fast browser-based invoicing and ledger system with one-click itemized invoice and quotation generation, automated tax and withholding calculations, real-time paid/pending/overdue client ledgers, and exportable accounting summaries.',
    outcome:
      'Eliminated manual billing calculation errors, accelerated invoice turnaround from hours to seconds, and gave leadership instant clarity over cash flow and overdue balances from any device.',
    stack: ['Itemized Billing', 'Automated Tax Splits', 'Live Client Ledgers', 'Branded PDF Export', 'Reconciliation Reports']
  },
  {
    id: 'doc-pipeline',
    name: 'Automated Operations & Reporting Pipeline',
    category: 'Workflow Automation',
    filterKey: 'automation',
    year: 'Flagship',
    image: './assets/pipeline-ui.webp',
    imageAlt: 'Automated Operations and Reporting Pipeline showing structured data intake, report generation, and client delivery',
    tagline: 'Turning slow, multi-step office routines into automated digital pipelines with scheduled reports and instant client notifications',
    summary:
      'End-to-end operational automation converting manual form entries and legacy spreadsheets into validated records, formatted PDF reports, and multi-step approval workflows.',
    metrics: [
      { value: 'Zero Re-Entry', label: 'Automated data sync' },
      { value: 'Scheduled', label: 'PDF report builder' },
      { value: 'Instant', label: 'Client notifications' }
    ],
    architecture: [
      { name: 'Data Intake', sub: 'Validated Forms' },
      { name: 'Sync Engine', sub: 'Structured Records' },
      { name: 'Report Builder', sub: 'Automated PDFs' },
      { name: 'Notifications', sub: 'Approval & Alerts' }
    ],
    problem:
      'Operations staff spent hours every week copying figures from intake forms and legacy spreadsheets into formatted documents, manually exporting PDFs, and chasing multi-step internal approvals by email.',
    built:
      'Built an automated workflow pipeline connecting structured intake forms with centralized databases, multi-step approval routing, templated PDF report generation, and scheduled client status alerts.',
    outcome:
      'Removed repetitive administrative bottlenecks, standardized client-facing reports across the organization, and freed operations teams to focus on high-value client delivery.',
    stack: ['Data Sync Pipelines', 'Approval Workflows', 'Automated PDF Engine', 'Scheduled Alerts', 'Legacy Migration']
  },
  {
    id: 'service-suite',
    name: 'Commercial Business Website & Client Intake System',
    category: 'Commercial Websites',
    filterKey: 'platforms',
    year: 'Flagship',
    image: './assets/website-ui.webp',
    imageAlt: 'Commercial Business Website and Client Intake System interface in dark mode',
    tagline: 'High-speed corporate web presence integrated with structured client onboarding and lead qualification workflows',
    summary:
      'Authority-building commercial website engineered for executive clarity, technical SEO discoverability, rapid mobile browsing, and direct client intake capture.',
    metrics: [
      { value: 'Mobile-First', label: 'Executive UI/UX' },
      { value: 'Qualified', label: 'Client intake flow' },
      { value: 'SEO-Ready', label: 'Fast global load' }
    ],
    architecture: [
      { name: 'Brand Positioning', sub: 'Executive Layout' },
      { name: 'Service Matrix', sub: 'Clear Deliverables' },
      { name: 'Client Intake', sub: 'Lead Qualification' },
      { name: 'Portal-Ready', sub: 'Scalable Base' }
    ],
    problem:
      'Outdated corporate templates buried core commercial offerings, loaded slowly on mobile devices, and failed to capture or qualify incoming B2B project inquiries effectively.',
    built:
      'Crafted a high-performance, responsive commercial website featuring authoritative service positioning, technical SEO architecture, structured client intake forms, and a scalable foundation ready for future client portals.',
    outcome:
      'Established immediate commercial credibility on every screen size and streamlined the path from first visit to qualified B2B project conversation.',
    stack: ['Mobile-First UI/UX', 'Technical SEO', 'Client Intake Forms', 'Lead Qualification', 'Portal-Ready Architecture']
  }
];

export const CRAFT_LAYERS = {
  frontend: {
    headline: 'Executive interfaces, client portals, and live dashboards.',
    summary:
      'Clean browser-based systems engineered for operational clarity from day one—so partners, staff, and clients can act immediately without friction.',
    callouts: [
      { figure: 'Executive Dashboards', caption: 'Real-time KPI visibility and structured operational workflows' },
      { figure: 'Mobile-First UI/UX', caption: 'Crisp, responsive layouts built for desktop and mobile control' }
    ],
    pillars: [
      {
        title: 'Custom client & ERP portals',
        body: 'Dedicated workspaces where leadership, staff, and clients manage cases, files, and deliverables securely.'
      },
      {
        title: 'Live operational dashboards',
        body: 'Searchable, filterable views that replace fragmented spreadsheets with live business metrics.'
      },
      {
        title: 'Commercial-grade craft',
        body: 'Authoritative visual hierarchy and fast interactions engineered for daily B2B reliability.'
      }
    ]
  },
  backend: {
    headline: 'Centralized databases, role permissions, and billing logic.',
    summary:
      'Structured operational backends with granular access controls, audit logs, and automated calculations built to scale with your business.',
    callouts: [
      { figure: 'Role-Based Access', caption: 'Granular permissions for partners, associates, staff, and clients' },
      { figure: 'Audit-Ready Ledgers', caption: 'Automated tax calculations, billing history, and reconciliation exports' }
    ],
    pillars: [
      {
        title: 'Centralized cloud databases',
        body: 'Structured data architecture keeping client records, invoices, and compliance schedules accurate.'
      },
      {
        title: 'Workflow & report automation',
        body: 'Connecting intake forms, approvals, PDF generation, and scheduled alerts into one pipeline.'
      },
      {
        title: 'Clean system integrations',
        body: 'Linking billing, document vaults, and notification channels without manual data re-entry.'
      }
    ]
  },
  cloud: {
    headline: 'Fast deployment, team onboarding, and long-term ownership.',
    summary:
      'From interactive prototype to live launch, every system is delivered cleanly with staff onboarding and full organizational ownership.',
    callouts: [
      { figure: 'Interactive Prototypes', caption: 'Validate every workflow screen early before full production launch' },
      { figure: 'Full Ownership', caption: 'Maintainable codebase, documentation, and direct team handover' }
    ],
    pillars: [
      {
        title: 'High-speed production launch',
        body: 'Reliable, fast HTTPS deployment engineered for consistent global performance.'
      },
      {
        title: 'Quality testing & security',
        body: 'Thorough workflow validation, permission checks, and responsive testing across devices.'
      },
      {
        title: 'Team onboarding & support',
        body: 'Clear documentation and guided handover so your team operates independently.'
      }
    ]
  }
};
