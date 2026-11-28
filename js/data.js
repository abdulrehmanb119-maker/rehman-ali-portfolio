/* ==========================================================================
   Structured Portfolio Data — Rehman Ali, Full-Stack Web & Automation
   Authentic, client-focused independent builder & AI-assisted workflow copy.
   ========================================================================== */

export const PROFILE = {
  name: 'Rehman Ali',
  role: 'Full-Stack Web & Automation',
  email: 'abdulrehmanb119@gmail.com',
  phone: '0325-2951875',
  phoneHref: 'tel:+923252951875',
  whatsapp: 'https://wa.me/923252951875'
};

// Optional: Paste your free Web3Forms access key (https://web3forms.com) below
// for background email delivery. When left blank, form submissions safely open
// a pre-filled WhatsApp & email inquiry handoff so no message is ever lost.
export const CONTACT_CONFIG = {
  web3formsAccessKey: ''
};

export const PROJECTS = [
  {
    id: 'client-portal',
    name: 'Client & Compliance Portal',
    category: 'Business portals',
    filterKey: 'portals',
    year: 'Featured',
    image: './assets/portal-ui.webp',
    imageAlt: 'Client and compliance portal interface visual',
    tagline: 'Centralized client tracking, deadline alerts, and organized document delivery',
    summary:
      'A custom web portal built for service teams to track client deliverables, surface upcoming compliance deadlines, and keep required files organized in one place.',
    metrics: [
      { value: 'Role-Based', label: 'Client & team access' },
      { value: 'Automated', label: 'Deadline alerts' },
      { value: 'Centralized', label: 'Document hub' }
    ],
    architecture: [
      { name: 'Client Login', sub: 'Secure Auth' },
      { name: 'Task Tracker', sub: 'Live Statuses' },
      { name: 'Document Vault', sub: 'Structured Files' },
      { name: 'Alert Engine', sub: 'Deadline Notices' }
    ],
    problem:
      'Client requests, compliance deadlines, and supporting documents were scattered across email threads and chat messages, leading to missed follow-ups and time-consuming manual check-ins.',
    built:
      'Built a clean browser-based portal with dedicated client and admin views, automated due-date reminders, structured document uploads, and filterable status tracking across every active account.',
    outcome:
      'Replaced fragmented email chains with a single source of truth so teams stay ahead of deadlines and clients can check progress or upload files without back-and-forth messages.',
    stack: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS', 'Automated Alerts']
  },
  {
    id: 'ops-dashboard',
    name: 'Invoicing & Operations Dashboard',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: 'Featured',
    image: './assets/invoicing-ui.webp',
    imageAlt: 'Invoicing and operations dashboard visual',
    tagline: 'Clean browser-based workflow replacing manual spreadsheets and ad-hoc tracking',
    summary:
      'A practical operations and billing web app that consolidates client orders, payment statuses, and printable invoices inside one fast dashboard.',
    metrics: [
      { value: 'Live View', label: 'Orders & billing' },
      { value: 'Structured', label: 'Database records' },
      { value: 'One-Click', label: 'Invoice export' }
    ],
    architecture: [
      { name: 'Web Dashboard', sub: 'React Interface' },
      { name: 'Cloud Database', sub: 'Firebase Store' },
      { name: 'Billing Logic', sub: 'Auto Totals' },
      { name: 'PDF Export', sub: 'Clean Invoices' }
    ],
    problem:
      'Day-to-day billing and job tracking depended on fragile multi-tab spreadsheets where copy-paste errors, version conflicts, and slow invoice formatting slowed down operations.',
    built:
      'Designed and shipped a responsive web dashboard with validated entry forms, automatic subtotal and balance calculations, instant search and filtering, and print-ready digital invoice generation.',
    outcome:
      'Eliminated manual spreadsheet errors, cut weekly invoicing overhead, and gave business owners clear visibility into pending and completed work from desktop or mobile.',
    stack: ['React', 'TypeScript', 'Firebase', 'HTML5 / CSS3', 'REST APIs']
  },
  {
    id: 'doc-pipeline',
    name: 'Document & Reporting Pipeline',
    category: 'Automation & tools',
    filterKey: 'automation',
    year: 'Featured',
    image: './assets/pipeline-ui.webp',
    imageAlt: 'Automated document and reporting pipeline visual',
    tagline: 'Streamlined data extraction, automated PDF generation, and client notifications',
    summary:
      'An automated back-office workflow that turns structured form and spreadsheet entries into formatted PDF reports and triggers timely client updates.',
    metrics: [
      { value: 'Automated', label: 'PDF reporting' },
      { value: 'Synced', label: 'Sheets & APIs' },
      { value: 'Instant', label: 'Client notices' }
    ],
    architecture: [
      { name: 'Data Intake', sub: 'Forms & Sheets' },
      { name: 'Parser Step', sub: 'Structured Sync' },
      { name: 'PDF Builder', sub: 'Clean Templates' },
      { name: 'Delivery', sub: 'Email & Alerts' }
    ],
    problem:
      'Team members spent hours every week copying raw figures from forms and Google Sheets into formatted documents, exporting PDFs by hand, and emailing clients individually.',
    built:
      'Created an automated reporting pipeline connecting structured input sources with templated PDF generation, clean data validation, and automatic delivery notifications.',
    outcome:
      'Turned a repetitive manual reporting process into a reliable one-click workflow with consistent formatting and faster client communication.',
    stack: ['JavaScript', 'Google Workspace', 'Sheets Automation', 'REST APIs', 'AI Workflows']
  },
  {
    id: 'service-suite',
    name: 'Business Website & Service Suite',
    category: 'Web platforms',
    filterKey: 'platforms',
    year: 'Featured',
    image: './assets/website-ui.webp',
    imageAlt: 'Business website and service suite studio visual',
    tagline: 'Modern responsive web presence with direct client inquiry workflows',
    summary:
      'A fast, conversion-focused business website built for clear service positioning, effortless mobile browsing, and direct WhatsApp and email lead capture.',
    metrics: [
      { value: 'Mobile-First', label: 'Responsive UI' },
      { value: 'Direct', label: 'Inquiry capture' },
      { value: 'Fast Host', label: 'Global edge CDN' }
    ],
    architecture: [
      { name: 'Brand Landing', sub: 'Responsive UI' },
      { name: 'Service Showcase', sub: 'Clear Hierarchy' },
      { name: 'Lead Capture', sub: 'Direct Routing' },
      { name: 'Edge Hosting', sub: 'Vercel / Cloudflare' }
    ],
    problem:
      'Outdated templates and cluttered landing pages made services hard to understand on mobile devices and added friction before potential clients could reach out.',
    built:
      'Crafted a clean, responsive web presence with clear service breakdowns, fast-loading visual assets, and direct one-tap WhatsApp and inquiry form workflows hosted on modern edge infrastructure.',
    outcome:
      'Delivered a sharp, trustworthy first impression on every screen size with a frictionless path from visitor to direct client conversation.',
    stack: ['HTML5 / CSS3', 'React', 'Tailwind CSS', 'Vercel', 'Cloudflare']
  }
];

export const CRAFT_LAYERS = {
  frontend: {
    headline: 'Responsive interfaces, client portals, and interactive dashboards.',
    summary:
      'I design and build clean browser-based interfaces that are intuitive from day one—so clients and internal teams can get work done without training manuals or clutter.',
    callouts: [
      { figure: 'React & TypeScript', caption: 'Modern component architecture for portals, dashboards, and web apps' },
      { figure: 'HTML5, CSS3 & Tailwind', caption: 'Responsive layouts and crisp UI/UX tailored for mobile and desktop' }
    ],
    pillars: [
      {
        title: 'Custom client portals',
        body: 'Clear, structured workspaces where clients can log in, review progress, share files, and stay updated.'
      },
      {
        title: 'Interactive dashboards',
        body: 'Practical views that turn messy spreadsheets into searchable, filterable screens built around daily tasks.'
      },
      {
        title: 'Modern UI/UX craft',
        body: 'Clear typography, balanced spacing, and smooth interactions that feel polished on phones, tablets, and desktops.'
      }
    ]
  },
  backend: {
    headline: 'Databases, authentication, and third-party integrations.',
    summary:
      'I connect your frontend to structured data, secure user logins, and automated workflows—keeping everything practical, reliable, and easy to manage.',
    callouts: [
      { figure: 'Firebase & Auth', caption: 'Structured cloud databases and role-based user access without heavy overhead' },
      { figure: 'APIs & Workspace', caption: 'REST APIs, Google Workspace / Sheets automation, and clean data sync' }
    ],
    pillars: [
      {
        title: 'Structured cloud databases',
        body: 'Clean data schemas in Firebase and relational stores that keep client records, invoices, and statuses accurate.'
      },
      {
        title: 'Google Workspace & Sheets automation',
        body: 'Connecting forms, spreadsheets, documents, and notifications so routine office tasks run automatically.'
      },
      {
        title: 'REST APIs & integrations',
        body: 'Linking payment tools, messaging channels, and external services into one streamlined workflow.'
      }
    ]
  },
  cloud: {
    headline: 'Fast hosting, version control, and AI-assisted delivery.',
    summary:
      'By pairing modern hosting platforms with AI-accelerated prototyping and clean version control, I take ideas from initial concept to live URL quickly without sacrificing quality.',
    callouts: [
      { figure: 'Vercel, Netlify & Cloudflare', caption: 'Fast, reliable HTTPS hosting with zero-friction updates' },
      { figure: 'AI-Accelerated Prototyping', caption: 'Early live previews and rapid iterations driven by your direct feedback' }
    ],
    pillars: [
      {
        title: 'Fast edge deployment',
        body: 'Clean launches on Vercel, Netlify, or Cloudflare so your site or portal loads quickly anywhere.'
      },
      {
        title: 'Version-controlled delivery',
        body: 'Organized repositories and predictable updates using GitHub so every change is tracked and reversible.'
      },
      {
        title: 'Clean handover & ownership',
        body: 'Clear setup documentation and full access handed directly to you—never locked into a black box.'
      }
    ]
  }
};
