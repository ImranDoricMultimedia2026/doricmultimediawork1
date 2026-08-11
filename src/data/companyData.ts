import { ServiceItem, TallySolution, ClientItem, TestimonialItem, AchievementItem, GalleryItem, BlogPost } from '../types';

export const COMPANY_INFO = {
  name: 'Doric Multimedia',
  tagline: 'Premier Tally Certified Partner & Enterprise Technology Consultants',
  establishedYear: 1999,
  yearsOfExcellence: '25+',
  clientsCount: '10,000+',
  trainedUsers: '50,000+',
  satisfactionRate: '99.8%',
  phonePrimary: '+91 98301 23456',
  phoneSecondary: '+91 33 2357 8900',
  phoneTollFree: '1800 123 4567',
  whatsappNumber: '+919830123456',
  emailPrimary: 'info@doricmultimedia.com',
  emailSales: 'sales@doricmultimedia.com',
  emailSupport: 'support@doricmultimedia.com',
  address: {
    building: 'Suite 402, Matrix Tower, Block EP & GP',
    street: 'Sector V, Salt Lake Electronics Complex',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700091',
    country: 'India',
  },
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.123!2d88.4312!3d22.5726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JDIxLjMiTiA4OMKwMjUnNTIuMyJF!5e0!3m2!1sen!2sin!4v1620000000000',
  certifications: [
    'Certified Tally 3-Star Master Sales & Implementation Partner',
    'Authorized Tally Academy Regional Training Provider',
    'ISO 9001:2015 Certified IT Solution Provider',
    'Authorized Tally Capital Channel Partner',
    'Tally Xcelerator Certified Business Coach',
  ]
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'tally-licensing',
    title: 'Tally Software Licensing & Upgrades',
    shortDesc: 'Official procurement, seamless license migration, and multi-user TallyPrime Gold & Server setup.',
    fullDesc: 'Get authentic TallyPrime licenses with guaranteed migration from older versions (Tally.ERP 9, Tally 7.2) to the latest TallyPrime 4.0/5.0 with automated e-Invoicing, e-Way bill creation, and multi-branch data synchronization.',
    iconName: 'ShieldCheck',
    features: [
      'Single User (Silver) & Multi-User (Gold) Edition Deployment',
      'Tally Server 9 High-Speed Enterprise Setup',
      'Instant License Activation & Account Management',
      'Tally Software Maintenance (TSS) Renewal',
      'Automated Multi-Location Data Sync'
    ],
    benefits: [
      '100% Authentic Licenses & Direct Tally Manufacturer Support',
      'Zero downtime migration with full historical data preservation',
      'Multi-currency and multi-company framework support'
    ],
    useCase: 'Best for growing businesses, manufacturing units, and CA firms requiring robust accounting infrastructure.',
    badge: 'Core Service'
  },
  {
    id: 'tdl-customization',
    title: 'Custom TDL & Module Development',
    shortDesc: 'Tailor-made Tally Definition Language (TDL) customizations for unique invoice formats, reports, and workflows.',
    fullDesc: 'Standard Tally is powerful, but custom TDL makes it perfect for your business. Our certified software architects build custom modules for specialized voucher approvals, customized barcoding, ERP integration, and industry-specific invoice templates.',
    iconName: 'Code2',
    features: [
      'Customized Invoice & Voucher Layouts with QR Codes',
      'Automated SMS & WhatsApp Invoice Dispatch',
      'Security & Role-Based Voucher Approval Workflows',
      'Barcode & RFID Scanner Integration inside Tally',
      'Custom Management Information System (MIS) Reports'
    ],
    benefits: [
      'Eliminate manual data entry errors by up to 90%',
      'Match exact statutory and customer-specific documentation needs',
      'Seamless upgrade compatibility with future Tally builds'
    ],
    useCase: 'Ideal for Distributors, Manufacturers, Retail Chains, and Import/Export enterprises with unique workflows.',
    badge: 'High Demand'
  },
  {
    id: 'tally-capital',
    title: 'Tally Capital MSME Financing',
    shortDesc: 'Collateral-free business loans and credit lines integrated directly into your Tally workflow.',
    fullDesc: 'Access quick, hassle-free business funding through Tally Capital. As an authorized channel partner, Doric Multimedia helps MSMEs secure working capital, invoice discounting, and equipment loans based on verified Tally business data.',
    iconName: 'Coins',
    features: [
      'Collateral-Free Business Loans up to ₹75 Lakhs',
      'Seamless Data Sharing via Tally Data Connector',
      'Transparent Interest Rates with Top Financial Institutions',
      'Quick Digital Approval in 24-48 Hours',
      'Flexible Repayment Schedules aligned with Cash Flow'
    ],
    benefits: [
      'No physical paperwork or lengthy bank visits',
      'Loan limits tailored to real verified turnover in Tally',
      'Preserve liquidity during festive peak stock requirements'
    ],
    useCase: 'Essential for MSMEs needing immediate working capital for stock expansion or trade credit.',
    badge: 'Fintech Solution'
  },
  {
    id: 'tally-course',
    title: 'Tally Academy Training & Certification',
    shortDesc: 'Industry-recognized vocational courses, GST return practical training, and certified accounting programs.',
    fullDesc: 'Doric Multimedia is East India’s premier Tally Academy partner. We offer hands-on training for commerce graduates, CA articles, and corporate accounting teams with official Tally Education certificates and 100% placement support.',
    iconName: 'GraduationCap',
    features: [
      'TallyPrime Practical Accounting & Inventory Modules',
      'Live GST Return Filing (GSTR-1, GSTR-3B, GSTR-9)',
      'Payroll, TDS, TCS, and E-Way Bill Hands-on Labs',
      'Authorized Tally Education Courseware & Online Exams',
      'Dedicated Job Placement Assistance Cell'
    ],
    benefits: [
      'Government & Industry recognized credential',
      'Trained on live industrial datasets and real business scenarios',
      'Boost employment opportunities and salary prospects'
    ],
    useCase: 'Designed for Commerce Students, Job Seekers, Accountants, and Finance Professionals.',
    badge: 'Education Partner'
  },
  {
    id: 'tally-xcelerator',
    title: 'Tally Xcelerator Business Advisory',
    shortDesc: 'Strategic management consulting, process auditing, and leadership coaching for MSME expansion.',
    fullDesc: 'Tally Xcelerator is an initiative empowering business owners to transition from operator to strategist. We audit your financial health, streamline inventory turnover, implement internal controls, and unlock scalable enterprise growth.',
    iconName: 'TrendingUp',
    features: [
      'Financial & Inventory Process Audit',
      'Cash Flow Optimization & Working Capital Management',
      'Leadership & Organization Structuring for Owners',
      'KPI Dashboards & Business Strategy Review',
      'Digital Transformation Roadmap for MSMEs'
    ],
    benefits: [
      'Achieve predictable quarterly profit margins',
      'Automate daily operations so founders can focus on strategy',
      'Strengthen credit ratings and investor readiness'
    ],
    useCase: 'Tailored for Founders, MDs, and Business Owners aiming to scale 3x-10x in 3 years.',
    badge: 'Strategic Advisory'
  },
  {
    id: 'tally-cloud',
    title: 'Tally on Cloud & Remote Access',
    shortDesc: 'Secure 24/7 cloud hosting for TallyPrime enabling work-from-anywhere across branches and mobile devices.',
    fullDesc: 'Run TallyPrime on ultra-fast, enterprise cloud servers. Access your accounting data anytime, anywhere on Windows, Mac, iPad, or Android phones with bank-grade encryption and automated daily off-site backups.',
    iconName: 'CloudServer',
    features: [
      'High-Performance Tier-4 Cloud Infrastructure',
      'Multi-Device Compatibility (Windows, macOS, Android, iOS)',
      'Bank-Grade 256-bit SSL Encryption & Firewall Protection',
      'Automated Hourly Offsite Data Backups',
      'Centralized Access for Multi-Branch Retail & Warehouses'
    ],
    benefits: [
      'Zero hardware maintenance or local server crashed risk',
      'Real-time inventory visibility across distributed stores',
      'Instant remote support and user access control'
    ],
    useCase: 'Perfect for Multi-location businesses, Remote Teams, and Traveling Executives.'
  },
  {
    id: 'amc-support',
    title: 'Annual Maintenance Contract (AMC) & Tech Support',
    shortDesc: 'Dedicated helpdesk, data recovery, year-end closing support, and statutory compliance updates.',
    fullDesc: 'Prevent accounting downtime with Doric Multimedia’s priority AMC support. Our certified engineers provide instant remote helpdesk assistance, data corruption recovery, year-end audit preparation, and statutory GST configuration.',
    iconName: 'Headset',
    features: [
      'Dedicated Support Engineer & Priority Phone/Remote Help',
      'Data Backup & Corruption Recovery SLA',
      'Year-End Financial Books Closing Assistance',
      'GST Portal Sync & Audit Reconciliation',
      'Quarterly Preventive Health Checkups for Tally Database'
    ],
    benefits: [
      'Guaranteed SLA response times (under 30 minutes)',
      'Peace of mind knowing critical financial records are secure',
      'Includes free staff refresher mini-trainings'
    ],
    useCase: 'Crucial for every enterprise relying on Tally for daily invoicing and statutory compliance.'
  },
  {
    id: 'statutory-consulting',
    title: 'Statutory & GST Compliance Automation',
    shortDesc: 'End-to-end configuration for e-Invoicing, e-Way Bills, TCS/TDS, and Audit Trail (MCA) compliance.',
    fullDesc: 'Stay 100% compliant with evolving Indian tax regulations. We configure automated e-Invoicing directly inside TallyPrime, MCA Audit Trail logging, GSTR-2B reconciliation, and automated TDS deductions.',
    iconName: 'FileSpreadsheet',
    features: [
      'Direct GST Portal API Integration for e-Invoices',
      'Automated GSTR-2B Reconciliation with Books',
      'MCA Audit Trail (Edit Log) Enablement & Verification',
      'Automated TCS & TDS Tax Calculation Engines',
      'Custom GST Exception Reports'
    ],
    benefits: [
      'Zero penalty risk from non-compliance or missed deadlines',
      'Save 40+ hours every month on manual tax reconciliation',
      'Seamless audit readiness for external statutory auditors'
    ],
    useCase: 'Mandatory for enterprises above e-Invoicing threshold limits and statutory audit requirements.'
  }
];

export const TALLY_SOLUTIONS: TallySolution[] = [
  {
    id: 'tally-software',
    slug: 'tally-software',
    title: 'TallyPrime & Tally Server 9',
    subtitle: 'The Gold Standard of Business Management & Accounting Software',
    heroTagline: 'Engineered for Unmatched Precision, Speed, and Statutory Compliance',
    shortDesc: 'Streamline accounting, inventory management, e-invoicing, GST compliance, and payroll with the world’s trusted business engine.',
    fullDesc: 'TallyPrime is designed to simplify business management so you can spend less time managing accounts and more time growing your business. As a certified 3-Star Tally Partner, Doric Multimedia provides end-to-end licensing, deployment, configuration, and priority migration for TallyPrime Silver, Gold, and enterprise Tally Server 9.',
    keyFeatures: [
      { title: 'Invoicing & e-Invoicing', desc: 'Generate GST-compliant invoices and auto-push data to the NIC portal for instant IRN generation.' },
      { title: 'Inventory Management', desc: 'Track stock across multiple godowns, batch-wise expiry, job costing, and re-order levels.' },
      { title: 'Bank Reconciliation', desc: 'Auto-reconcile bank statements with 100+ supported Indian banks in seconds.' },
      { title: 'Multi-Currency & Branch Sync', desc: 'Seamlessly consolidate accounts across global offices and domestic branches.' },
      { title: 'Audit Trail (MCA Compliant)', desc: 'Built-in edit log to maintain immutable records compliant with Ministry of Corporate Affairs norms.' },
      { title: 'Tally on Mobile App', desc: 'Access real-time sales reports, outstanding receivables, and customer balances on iOS and Android.' }
    ],
    benefits: [
      'Instant access to 400+ executive business reports',
      'Complete statutory peace of mind for GST, TDS, TCS & Income Tax',
      'High-speed multi-user transaction handling via Tally Server 9'
    ],
    targetAudience: ['Traders & Retailers', 'Manufacturers & Assemblers', 'Chartered Accountants', 'Services & Consultancies', 'Distributors'],
    ctaText: 'Get Genuine TallyPrime License',
    stats: [
      { label: 'Licensed Deployments', value: '10,000+' },
      { label: 'Data Processing Speed', value: 'Sub-Second' },
      { label: 'Uptime SLA', value: '99.9%' }
    ]
  },
  {
    id: 'tally-capital',
    slug: 'tally-capital',
    title: 'Tally Capital',
    subtitle: 'Hassle-Free MSME Growth Capital & Working Capital Financing',
    heroTagline: 'Unlocking Quick, Unsecured Business Funding Powered by Your Tally Financial Credentials',
    shortDesc: 'Get fast, collateral-free loans up to ₹75 Lakhs with transparent terms and rapid digital disbursal directly into your account.',
    fullDesc: 'Tally Capital is a revolutionary fintech ecosystem that bridges the gap between ambitious MSMEs and leading financial institutions. By connecting your verified TallyPrime transaction history, Doric Multimedia enables friction-free credit approvals without demanding real estate collateral or tedious physical paperwork.',
    keyFeatures: [
      { title: 'Unsecured Working Capital', desc: 'Flexible credit lines up to ₹75 Lakhs for stock purchase, expansion, or seasonal demands.' },
      { title: 'Invoice Discounting', desc: 'Convert unpaid B2B customer invoices into immediate cash flow without waiting 90 days.' },
      { title: 'Digital Application Flow', desc: 'Apply in 3 simple steps via your Tally accounting data with zero physical documents.' },
      { title: 'Competitive Rates', desc: 'Partnered with top RBI-regulated banks & NBFCs offering competitive interest rates.' },
      { title: 'Custom Tenure Options', desc: 'Repayment options ranging from 6 months to 36 months aligned with your cash flow cycle.' }
    ],
    benefits: [
      'Disbursal within 24 to 48 hours of digital verification',
      'Preserve ownership control without pledged assets',
      'Boost purchasing power to negotiate cash discounts with vendors'
    ],
    targetAudience: ['Wholesalers & Distributors', 'Manufacturing MSMEs', 'Contractors & Suppliers', 'Export Houses'],
    ctaText: 'Check Business Loan Eligibility',
    stats: [
      { label: 'Total Loan Disbursed', value: '₹50+ Cr' },
      { label: 'Average Disbursal Time', value: '24 Hours' },
      { label: 'Max Loan Sanction', value: '₹75 Lakhs' }
    ]
  },
  {
    id: 'tally-course',
    slug: 'tally-course',
    title: 'Tally Academy Course & Certification',
    subtitle: 'Industry-Accredited Professional Accounting & GST Vocational Training',
    heroTagline: 'Transform Commerce & Finance Education into Guaranteed Career Placement',
    shortDesc: 'Master practical TallyPrime accounting, inventory control, GST return filing, and corporate compliance with hands-on industrial projects.',
    fullDesc: 'Doric Multimedia is East India’s benchmark training institute for Tally Education. Our comprehensive curriculum blends practical bookkeeping with real-world statutory compliance, preparing candidates to step confidently into roles as Accounts Executives, Tax Consultants, and Inventory Managers.',
    keyFeatures: [
      { title: 'TallyPrime Professional Certification', desc: 'Official diploma backed by Tally Education Pvt. Ltd. recognized globally.' },
      { title: 'Practical GST Return Filing', desc: 'Hands-on practice filing GSTR-1, GSTR-3B, and GSTR-9 on dummy statutory portals.' },
      { title: 'Payroll & Statutory Compliance', desc: 'Compute PF, ESI, Professional Tax, TDS deductions, and auto-generate Pay Slips.' },
      { title: 'Advanced Inventory & Job Costing', desc: 'Manage multi-location godowns, bill of materials (BOM), and manufacturing journal entries.' },
      { title: 'Career Guidance & Placements', desc: 'Dedicated interview preparation, resume building, and placement with 500+ corporate hirers.' }
    ],
    benefits: [
      '100% practical lab-based training with real industrial books',
      'Taught by certified Tally Master Trainers with 15+ years experience',
      'Lifetime career placement support through Doric Alumni network'
    ],
    targetAudience: ['B.Com / M.Com Students', 'Job Seekers & Fresh Graduates', 'Junior Accountants', 'Small Business Owners'],
    ctaText: 'Enroll in Upcoming Tally Batch',
    stats: [
      { label: 'Students Trained', value: '50,000+' },
      { label: 'Placement Record', value: '92%' },
      { label: 'Partner Hirers', value: '500+' }
    ]
  },
  {
    id: 'tally-xcelerator',
    slug: 'tally-xcelerator',
    title: 'Tally Xcelerator',
    subtitle: 'Enterprise Business Coaching & Growth Acceleration for MSME Founders',
    heroTagline: 'Empowering Business Owners to Build System-Driven, Scalable Enterprises',
    shortDesc: 'Structured advisory program designed to audit operational gaps, optimize working capital, and accelerate revenue expansion.',
    fullDesc: 'Most business owners are trapped in the daily grind of operational fire-fighting. Tally Xcelerator is a specialized advisory initiative led by Doric Multimedia’s senior business strategists to install robust management systems, financial controls, and KPI tracking so your business thrives independently.',
    keyFeatures: [
      { title: 'Operational Diagnostics', desc: 'In-depth 360-degree audit of your accounting, inventory, supply chain, and cash flow cycles.' },
      { title: 'Working Capital Optimization', desc: 'Identify blocked funds, slow-moving inventory, and outstanding receivables to release cash.' },
      { title: 'Management Information System (MIS)', desc: 'Design customized executive dashboards for instant visibility on profit margins and sales ROI.' },
      { title: 'Organization & Delegation Framework', desc: 'Define clear job roles, SOPs, and performance metrics to delegate daily operations.' },
      { title: 'Quarterly Growth Advisory', desc: 'Regular strategy reviews with veteran business coaches to track growth targets.' }
    ],
    benefits: [
      'Transition from reactive operator to strategic leader',
      'Increase net profit margins by 15% to 30% through wastage reduction',
      'Build a self-sustaining business structure ready for institutional investment'
    ],
    targetAudience: ['MSME Founders & Managing Directors', 'Second-Generation Business Successors', 'CXOs & Finance Directors'],
    ctaText: 'Schedule Business Diagnostic Call',
    stats: [
      { label: 'Businesses Coached', value: '250+' },
      { label: 'Average Revenue Boost', value: '35%' },
      { label: 'Operational Efficiency', value: '+45%' }
    ]
  }
];

export const CLIENTS_LIST: ClientItem[] = [
  { id: '1', name: 'Bengal Tea & Fabrics Ltd.', category: 'Manufacturing', location: 'Kolkata, WB', logoText: 'BTF', description: 'Multi-location inventory and Tally Server 9 enterprise setup.' },
  { id: '2', name: 'Eastern Engineering Works', category: 'Manufacturing', location: 'Howrah, WB', logoText: 'EEW', description: 'Custom TDL for job-work and bill of materials (BOM).' },
  { id: '3', name: 'Pioneer Pharma Distributors', category: 'Retail & Trading', location: 'Kolkata, WB', logoText: 'PPD', description: 'Batch-wise expiry tracking & automated WhatsApp invoicing.' },
  { id: '4', name: 'S. N. Sen & Associates (CAs)', category: 'CA & Finance', location: 'Salt Lake, WB', logoText: 'SNS', description: 'Multi-user Tally Prime Gold & GSTR-2B reconciliation hub.' },
  { id: '5', name: 'Metro Logistics India Pvt Ltd', category: 'Logistics & Healthcare', location: 'Durgapur, WB', logoText: 'MLI', description: 'e-Way Bill automation & fleet expense tracking module.' },
  { id: '6', name: 'Global Tech Hardware Chains', category: 'Retail & Trading', location: 'Siliguri, WB', logoText: 'GTH', description: 'Multi-branch Tally on Cloud deployment across 12 outlets.' },
  { id: '7', name: 'Standard Steel Fabrication', category: 'Manufacturing', location: 'Asansol, WB', logoText: 'SSF', description: 'Tally Capital working capital loan sanction of ₹45 Lakhs.' },
  { id: '8', name: 'Apex Diagnostic Centres', category: 'Logistics & Healthcare', location: 'Kolkata, WB', logoText: 'ADC', description: 'Tally customization for central lab billing & branch sync.' },
  { id: '9', name: 'Roy & Chatterjee Tax Consultants', category: 'CA & Finance', location: 'Ranchi, JH', logoText: 'RCT', description: 'Audit trail MCA compliance and priority AMC helpdesk.' },
  { id: '10', name: 'Sunrise FMCG Wholesalers', category: 'Retail & Trading', location: 'Guwahati, AS', logoText: 'SFW', description: 'Barcode scanning integration and daily cash flow dashboards.' },
  { id: '11', name: 'Horizon Educational Academy', category: 'Enterprise', location: 'Kolkata, WB', logoText: 'HEA', description: 'Student fee management TDL and Tally Academy training.' },
  { id: '12', name: 'National Paper Mills Corp', category: 'Enterprise', location: 'Haldia, WB', logoText: 'NPM', description: 'High-speed Tally Server 9 with custom audit controls.' }
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Rajesh Agrawal',
    designation: 'Managing Director',
    company: 'Bengal Tea & Fabrics Ltd.',
    location: 'Kolkata',
    rating: 5,
    content: 'Doric Multimedia transformed our accounting workflow. Their Tally Server 9 implementation handles our 15 branches seamlessly with zero delay. Whenever we faced a statutory update or required a custom report, their engineering team resolved it within hours.',
    solutionUsed: 'Tally Server 9 & Custom TDL',
    year: '2025'
  },
  {
    id: 't2',
    name: 'CA Alok Mukherjee',
    designation: 'Senior Partner',
    company: 'S. N. Sen & Associates',
    location: 'Salt Lake, Kolkata',
    rating: 5,
    content: 'As a Chartered Accountant firm handling over 300 client audits, data reliability is paramount. Doric Multimedia has been our trusted Tally partner for 18 years. Their knowledge of statutory e-Invoicing, Audit Trail, and GSTR reconciliations is second to none.',
    solutionUsed: 'TallyPrime Gold & AMC',
    year: '2026'
  },
  {
    id: 't3',
    name: 'Sanjay Ghosh',
    designation: 'Founder & CEO',
    company: 'Pioneer Pharma Distributors',
    location: 'Howrah',
    rating: 5,
    content: 'The custom TDL developed by Doric Multimedia for batch-wise expiry alerts and automatic WhatsApp invoice sending reduced our billing time by 60%. Furthermore, Tally Capital helped us secure ₹35 Lakhs working capital without pledging collateral!',
    solutionUsed: 'Custom TDL & Tally Capital',
    year: '2025'
  },
  {
    id: 't4',
    name: 'Priya Sharma',
    designation: 'Head of Finance',
    company: 'Global Tech Hardware Chains',
    location: 'Siliguri',
    rating: 5,
    content: 'Transitioning our 12 retail showrooms to Tally on Cloud hosted by Doric Multimedia was the best strategic decision we made. Our directors now monitor real-time sales and stock levels from mobile devices anywhere in the country.',
    solutionUsed: 'Tally on Cloud & Tally Prime',
    year: '2026'
  }
];

export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    year: '1999',
    title: 'Doric Multimedia Founded in Kolkata',
    category: 'Milestone',
    description: 'Established with a visionary goal to empower East India enterprises with computerized accounting and IT software solutions.',
    highlightStat: 'Inception'
  },
  {
    year: '2005',
    title: 'Achieved Tally Certified Master Partner Status',
    category: 'Certification',
    description: 'Awarded 3-Star Master Partnership for exceptional technical expertise, license volume, and customer satisfaction.',
    highlightStat: '3-Star Partner'
  },
  {
    year: '2012',
    title: 'Surpassed 10,000 Corporate Client Deployments',
    category: 'Milestone',
    description: 'Crossed the landmark threshold of 10,000 active Tally business deployments across West Bengal, Bihar, Jharkhand, and Assam.',
    highlightStat: '10k+ Deployments'
  },
  {
    year: '2017',
    title: 'GST Transformation Excellence Award',
    category: 'Award',
    description: 'Recognized by Tally Solutions India for successfully transitioning over 4,000 MSMEs into the GST regime with zero compliance default.',
    highlightStat: 'Excellence Award'
  },
  {
    year: '2021',
    title: 'Tally Academy Regional Leadership Recognition',
    category: 'Certification',
    description: 'Trained and certified over 50,000 commerce students and corporate staff with high job placement retention rates.',
    highlightStat: '50k+ Students'
  },
  {
    year: '2024',
    title: 'Launched Tally Capital & Cloud Acceleration',
    category: 'Milestone',
    description: 'Expanded into fintech and enterprise cloud infrastructure, disbursing over ₹50 Crores in collateral-free MSME growth credit.',
    highlightStat: '₹50Cr+ Disbursed'
  },
  {
    year: '2026',
    title: '25 Years of Unbroken Trust & Technology Mastery',
    category: 'Milestone',
    description: 'Celebrating a quarter-century of technical leadership, digital innovation, and business empowerment across Eastern India.',
    highlightStat: '25 Years Silver Jubilee'
  }
];

export const GALLERY_LIST: GalleryItem[] = [
  {
    id: 'g1',
    title: 'TallyPrime 5.0 Enterprise Summit Kolkata',
    category: 'Expos & Summits',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
    date: 'January 2026',
    description: 'Keynote address on automated e-Invoicing and AI-assisted financial reconciliation at Matrix Tower Auditorium.'
  },
  {
    id: 'g2',
    title: 'Tally Academy Vocational Training Lab',
    category: 'Training & Seminars',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop',
    date: 'December 2025',
    description: 'Hands-on practical GST return filing lab session for B.Com candidates at Salt Lake training center.'
  },
  {
    id: 'g3',
    title: 'MSME Growth & Tally Capital Conclave',
    category: 'Client Events',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    date: 'November 2025',
    description: 'Interactive session educating 150+ MSME directors on collateral-free working capital solutions.'
  },
  {
    id: 'g4',
    title: 'Corporate TDL Engineering Lab',
    category: 'Corporate Campus',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    date: 'October 2025',
    description: 'Doric Multimedia software architects coding customized Tally definitions for manufacturing clients.'
  },
  {
    id: 'g5',
    title: 'Tally Regional Partner Recognition Ceremony',
    category: 'Expos & Summits',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop',
    date: 'August 2025',
    description: 'Felicitation ceremony recognizing Doric Multimedia for 25 years of outstanding service in East India.'
  },
  {
    id: 'g6',
    title: 'Chartered Accountants GST Workshop',
    category: 'Training & Seminars',
    imageUrl: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1200&auto=format&fit=crop',
    date: 'July 2025',
    description: 'Technical deep-dive on Audit Trail MCA compliance & GSTR-2B automation for senior CAs.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'gstr-2b-reconciliation-tallyprime-2026',
    title: 'Mastering Automated GSTR-2B Reconciliation in TallyPrime 5.0',
    excerpt: 'Discover how automated GSTR-2B matching inside TallyPrime saves CA firms and accountants 40+ hours every month while claiming 100% accurate Input Tax Credit (ITC).',
    category: 'GST & Taxation',
    author: 'Doric Tax Research Desk',
    authorRole: 'Senior GST Consultant',
    date: 'February 4, 2026',
    readTime: '6 min read',
    featured: true,
    tags: ['TallyPrime', 'GSTR-2B', 'Input Tax Credit', 'GST Compliance', 'Automated Accounting'],
    content: `
      <h2>The Input Tax Credit Challenge for Indian MSMEs</h2>
      <p>Under current Indian GST regulations, claiming Input Tax Credit (ITC) requires precise reconciliation between your books of accounts and the GSTR-2B auto-drafted statement generated on the GST Portal. Discrepancies can lead to severe tax notices, blocked credit, or statutory interest penalties.</p>
      
      <h3>Why Manual Spreadsheet Matching Fails</h3>
      <p>Traditional Excel-based reconciliation becomes impossible when dealing with hundreds of monthly vendor invoices. Human error, minor round-off differences, invoice numbering variations, and delayed vendor filings create massive backlogs.</p>

      <h3>How TallyPrime 5.0 Solves GSTR-2B Reconciliation</h3>
      <p>TallyPrime 5.0 introduces direct portal synchronization. By downloading GSTR-2B JSON files directly into Tally, the system automatically categorizes vouchers into three smart buckets:</p>
      <ul>
        <li><strong>Fully Matched:</strong> Vouchers where GSTIN, invoice number, tax amount, and date match 100%.</li>
        <li><strong>Partially Matched:</strong> Vouchers with minor invoice number or date differences that can be reconciled with 1-click.</li>
        <li><strong>Unmatched / Missing in Books:</strong> Invoices reported by suppliers but missing in your accounts, enabling immediate follow-up.</li>
      </ul>

      <blockquote>"Automating GSTR-2B reconciliation inside TallyPrime ensures you never miss eligible ITC while eliminating the threat of tax notices due to over-claiming."</blockquote>

      <h3>Step-by-Step Configuration Guide</h3>
      <p>To enable direct portal sync in TallyPrime, navigate to <em>Display More Reports > Statutory Reports > GST Reports > GSTR-2B Reconciliation</em>. Log in using your GST portal credentials to pull real-time data securely.</p>
      <p>For custom reconciliation workflows or multi-branch GSTINs, contact Doric Multimedia's dedicated Tally engineering desk today.</p>
    `,
    relatedSlugs: ['tally-capital-msme-financing-guide-2026', 'mca-audit-trail-compliance-tallyprime']
  },
  {
    id: 'b2',
    slug: 'tally-capital-msme-financing-guide-2026',
    title: 'How MSMEs Can Secure Collateral-Free Loans via Tally Capital',
    excerpt: 'Learn how your verified Tally financial data can unlock up to ₹75 Lakhs in working capital financing within 24 hours without mortgaging physical assets.',
    category: 'MSME Growth',
    author: 'Financial Advisory Desk',
    authorRole: 'Tally Capital Strategist',
    date: 'January 20, 2026',
    readTime: '5 min read',
    featured: false,
    tags: ['Tally Capital', 'MSME Loan', 'Working Capital', 'Collateral Free', 'Fintech'],
    content: `
      <h2>Bridging the MSME Credit Gap in Eastern India</h2>
      <p>For decades, traditional bank financing required small business owners to mortgage commercial property or residential real estate. For fast-growing trading and manufacturing firms, this collateral constraint blocked seasonal expansion and cash flow agility.</p>

      <h3>The Power of Verified Tally Accounting Credentials</h3>
      <p>Tally Capital changes the game by evaluating your business based on real operational health — sales turnover, inventory velocity, and payment discipline recorded inside your Tally database.</p>

      <h3>Key Advantages of Tally Capital Funding</h3>
      <ul>
        <li><strong>100% Unsecured:</strong> No requirement for land, property, or fixed deposit collateral.</li>
        <li><strong>Rapid Sanction:</strong> Digital evaluation powered by AI algorithms disburses funds in 24 to 48 hours.</li>
        <li><strong>Flexible Tenure:</strong> Select repayment cycles from 6 to 36 months tailored to your trade receivables cycle.</li>
      </ul>

      <p>To check your business eligibility, contact Doric Multimedia's authorized Tally Capital desk today for a confidential assessment.</p>
    `,
    relatedSlugs: ['gstr-2b-reconciliation-tallyprime-2026', 'tally-on-cloud-vs-local-server-2026']
  },
  {
    id: 'b3',
    slug: 'tally-on-cloud-vs-local-server-2026',
    title: 'Tally on Cloud vs Local Server: Which Is Right for Your Multi-Branch Business?',
    excerpt: 'An objective architectural comparison of on-premise Tally Server deployment versus Tier-4 Cloud hosting for security, speed, and remote access.',
    category: 'Technology',
    author: 'Cloud Infrastructure Team',
    authorRole: 'Enterprise Solution Architect',
    date: 'January 12, 2026',
    readTime: '7 min read',
    featured: false,
    tags: ['Tally on Cloud', 'Tally Server 9', 'Remote Access', 'Data Security', 'Multi-Branch'],
    content: `
      <h2>The Remote Access Imperative</h2>
      <p>Modern businesses no longer operate from a single office desk. Executives, sales managers, and warehouse supervisors demand real-time access to stock levels and sales invoices from smartphones, tablets, and home laptops.</p>

      <h3>Option 1: Local On-Premise Tally Server 9</h3>
      <p>Ideal for large manufacturing plants and head offices with 20+ concurrent local users who require ultra-fast local LAN transaction speeds and complete physical data custody.</p>

      <h3>Option 2: Tier-4 Cloud Hosted Tally</h3>
      <p>Perfect for multi-store retail chains, remote work teams, and businesses with multiple godowns. Offers 99.9% uptime, automated hourly backups, and access across Windows, macOS, Android, and iOS without hardware maintenance costs.</p>

      <h3>Summary Recommendation</h3>
      <p>At Doric Multimedia, we conduct a free infrastructure audit to help you decide whether a local server, pure cloud, or hybrid Tally architecture best fits your budget and growth targets.</p>
    `,
    relatedSlugs: ['gstr-2b-reconciliation-tallyprime-2026']
  },
  {
    id: 'b4',
    slug: 'mca-audit-trail-compliance-tallyprime',
    title: 'MCA Audit Trail (Edit Log) Mandatory Rules: What Business Owners Must Know',
    excerpt: 'Everything companies registered under the Companies Act need to know about mandatory audit log compliance and how TallyPrime Edit Log keeps you 100% safe.',
    category: 'Tally Updates',
    author: 'Compliance Audit Cell',
    authorRole: 'Chartered Accountant & Technical Lead',
    date: 'December 28, 2025',
    readTime: '4 min read',
    featured: false,
    tags: ['Audit Trail', 'MCA Compliance', 'TallyPrime Edit Log', 'Statutory Audit'],
    content: `
      <h2>Understanding the Ministry of Corporate Affairs (MCA) mandate</h2>
      <p>The Ministry of Corporate Affairs mandated that all corporate entities utilizing accounting software must maintain an immutable Audit Trail (Edit Log) for every single financial transaction.</p>

      <h3>What Does TallyPrime Edit Log Record?</h3>
      <p>TallyPrime Edit Log creates a tamper-proof audit timestamp recording who created a voucher, when it was modified, what exact fields were altered, and if any entry was deleted.</p>

      <h3>Key Do's and Don'ts for Directors</h3>
      <ul>
        <li><strong>Do NOT disable the Edit Log:</strong> Modifying underlying software code to bypass audit logging violates statutory laws.</li>
        <li><strong>Do enforce user security roles:</strong> Assign strict username/password credentials to every staff member in Tally.</li>
      </ul>
      <p>Doric Multimedia offers complimentary MCA audit verification checkups for registered companies in Eastern India.</p>
    `,
    relatedSlugs: ['gstr-2b-reconciliation-tallyprime-2026']
  }
];
