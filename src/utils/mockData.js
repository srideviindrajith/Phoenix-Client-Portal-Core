// Phoenix Client Portal Core - Mock Data & Local State Init

export const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    name: "PhoenixAI Core LLM Integration",
    category: "AI Model Development",
    description: "Integrating custom fine-tuned LLaMA-3 models into the client's internal workflow systems, optimizing inference performance, and setting up token tracking APIs.",
    status: "In Progress",
    progress: 68,
    startDate: "2026-05-10",
    endDate: "2026-08-15",
    milestones: [
      { id: "m1", name: "Data Gathering & Cleansing", date: "2026-05-25", status: "completed" },
      { id: "m2", name: "Fine-tuning & LoRA setup", date: "2026-06-20", status: "completed" },
      { id: "m3", name: "Backend API Framework", date: "2026-07-15", status: "pending" },
      { id: "m4", name: "UI Integration & Beta Testing", date: "2026-08-01", status: "pending" },
    ],
    timeline: [
      { name: "Phase 1: Discovery", status: "completed", date: "May 15" },
      { name: "Phase 2: R&D & Fine-Tuning", status: "completed", date: "June 25" },
      { name: "Phase 3: Integration & APIs", status: "active", date: "July 20" },
      { name: "Phase 4: Client QA", status: "upcoming", date: "August 5" },
      { name: "Phase 5: Deploy & Handover", status: "upcoming", date: "August 15" },
    ],
    team: ["Dr. Sarah Chen (Lead AI Scientist)", "Marcus Vance (Backend Dev)"],
    taskNotes: "Marcus is refactoring the API response streaming handlers to support low-latency WebSockets."
  },
  {
    id: "proj-2",
    name: "SaaS Analytics Dashboard",
    category: "Web Application",
    description: "Building a high-performance visual dashboard rendering real-time business metrics, user engagement charts, and financial analytics for Phoenix Enterprise clients.",
    status: "In Review",
    progress: 92,
    startDate: "2026-04-01",
    endDate: "2026-07-10",
    milestones: [
      { id: "m2-1", name: "UX/UI High-Fidelity Mockups", date: "2026-04-15", status: "completed" },
      { id: "m2-2", name: "Frontend Mockups & Chart JS Setup", date: "2026-05-10", status: "completed" },
      { id: "m2-3", name: "Real-time WebSockets Hookup", date: "2026-06-12", status: "completed" },
      { id: "m2-4", name: "Security Audit & Performance Tuning", date: "2026-06-30", status: "completed" },
      { id: "m2-5", name: "Final Client Review", date: "2026-07-08", status: "pending" },
    ],
    timeline: [
      { name: "Phase 1: UX/UI Designs", status: "completed", date: "April 15" },
      { name: "Phase 2: Frontend Layout", status: "completed", date: "May 10" },
      { name: "Phase 3: Integration & Backend", status: "completed", date: "June 12" },
      { name: "Phase 4: Optimization", status: "completed", date: "June 30" },
      { name: "Phase 5: Client Handoff", status: "active", date: "July 10" },
    ],
    team: ["Elena Rostova (Lead UX Designer)", "Kenji Sato (Frontend Dev)"],
    taskNotes: "Currently awaiting final approval on the CSV export tool from the client's financial compliance team."
  },
  {
    id: "proj-3",
    name: "Automated Data Quality Agent",
    category: "AI Agent Development",
    description: "Creating an autonomous AI agent capable of parsing multi-format relational schemas, running automated rule checks, and auto-correcting malformed JSON tables.",
    status: "Planning",
    progress: 15,
    startDate: "2026-07-01",
    endDate: "2026-10-30",
    milestones: [
      { id: "m3-1", name: "Architecture & Design Spec", date: "2026-07-20", status: "pending" },
      { id: "m3-2", name: "Engine Skeleton & Parsers", date: "2026-08-30", status: "pending" },
      { id: "m3-3", name: "Correction Agent Training Run", date: "2026-09-25", status: "pending" },
      { id: "m3-4", name: "Enterprise API Launch", date: "2026-10-20", status: "pending" },
    ],
    timeline: [
      { name: "Phase 1: Architecture Draft", status: "active", date: "July 20" },
      { name: "Phase 2: Core Parsers", status: "upcoming", date: "August 30" },
      { name: "Phase 3: AI Training", status: "upcoming", date: "September 25" },
      { name: "Phase 4: Release Candidate", status: "upcoming", date: "October 20" },
    ],
    team: ["Dr. Sarah Chen (Lead AI Scientist)", "Liam Sterling (Ops & System Eng)"],
    taskNotes: "Design specifications are being finalized. First tech-sync meeting scheduled for Monday."
  }
];

export const INITIAL_INVOICES = [
  {
    id: "inv-1",
    number: "PHX-2026-004",
    amount: 14500.00,
    issuedDate: "2026-06-25",
    dueDate: "2026-07-25",
    status: "Pending",
    paymentMethod: "Bank Transfer",
    billingAddress: {
      company: "Acme Enterprises Inc.",
      address: "100 Innovation Way, Suite 400, San Francisco, CA 94105",
      email: "finance@acme.com"
    },
    items: [
      { description: "PhoenixAI Core LLM Integration - Milestone 2 (Fine-tuning & LoRA Setup)", qty: 1, rate: 8500.00, amount: 8500.00 },
      { description: "Consulting & Cloud Architecture Deployment Services (50 hours)", qty: 50, rate: 120.00, amount: 6000.00 }
    ]
  },
  {
    id: "inv-2",
    number: "PHX-2026-003",
    amount: 22000.00,
    issuedDate: "2026-05-15",
    dueDate: "2026-06-15",
    status: "Paid",
    paymentMethod: "Credit Card (Visa - 4242)",
    billingAddress: {
      company: "Acme Enterprises Inc.",
      address: "100 Innovation Way, Suite 400, San Francisco, CA 94105",
      email: "finance@acme.com"
    },
    items: [
      { description: "SaaS Analytics Dashboard - Milestone 2 & 3 Development Services", qty: 1, rate: 18000.00, amount: 18000.00 },
      { description: "UX/UI Revision & Responsive Design Adaptations", qty: 1, rate: 4000.00, amount: 4000.00 }
    ]
  },
  {
    id: "inv-3",
    number: "PHX-2026-002",
    amount: 5000.00,
    issuedDate: "2026-04-05",
    dueDate: "2026-05-05",
    status: "Paid",
    paymentMethod: "Bank Transfer",
    billingAddress: {
      company: "Acme Enterprises Inc.",
      address: "100 Innovation Way, Suite 400, San Francisco, CA 94105",
      email: "finance@acme.com"
    },
    items: [
      { description: "Initial Strategy, Discovery Workshop, and Technical Architecture Scope", qty: 1, rate: 5000.00, amount: 5000.00 }
    ]
  },
  {
    id: "inv-4",
    number: "PHX-2026-005",
    amount: 7500.00,
    issuedDate: "2026-07-01",
    dueDate: "2026-07-15",
    status: "Overdue",
    paymentMethod: "Bank Transfer",
    billingAddress: {
      company: "Acme Enterprises Inc.",
      address: "100 Innovation Way, Suite 400, San Francisco, CA 94105",
      email: "finance@acme.com"
    },
    items: [
      { description: "Retainer for Q3 Dedicated AI Support and Infrastructure Maintenance", qty: 1, rate: 7500.00, amount: 7500.00 }
    ]
  }
];

export const INITIAL_TICKETS = [
  {
    id: "tkt-1",
    title: "VPC Peering Connection Timeout",
    description: "The custom fine-tuned LLaMA inference API returns timeouts when queried from within our private VPC subnet. Public endpoint queries function normally.",
    priority: "High",
    status: "In Progress",
    category: "Infrastructure",
    createdDate: "2026-07-02",
    messages: [
      { sender: "client", text: "We set up the VPC peering routes as described in the documentation, but we're getting gateway timeouts when hitting the model cluster.", timestamp: "2026-07-02 10:14 AM" },
      { sender: "support", text: "Hello! Our DevOps team is currently reviewing your VPC route tables and security groups. It seems there's a missing ingress rule for port 8080 in your target group. We are cross-verifying.", timestamp: "2026-07-02 11:30 AM" },
      { sender: "client", text: "Got it, thanks. Let us know if we need to modify our local routing tables.", timestamp: "2026-07-02 11:45 AM" }
    ]
  },
  {
    id: "tkt-2",
    title: "Chart rendering error on iOS 17.4",
    description: "The client dashboard charts break on Safari iOS 17.4 when switching from Portrait to Landscape orientation. The canvas fails to resize correctly.",
    priority: "Medium",
    status: "Open",
    category: "Frontend UI",
    createdDate: "2026-07-03",
    messages: [
      { sender: "client", text: "Our CEO noticed that the charts freeze and scale incorrectly on iPhone Safari. Reloading solves it temporarily but orientation change triggers the crash.", timestamp: "2026-07-03 04:22 PM" }
    ]
  },
  {
    id: "tkt-3",
    title: "Initial API Token Keys Issuance",
    description: "Need API keys generated for the staging workspace environment to run integration smoke tests.",
    priority: "Low",
    status: "Resolved",
    category: "Access & Security",
    createdDate: "2026-06-15",
    messages: [
      { sender: "client", text: "Can you provide the initial credentials and API keys for staging environment?", timestamp: "2026-06-15 09:00 AM" },
      { sender: "support", text: "API keys generated and sent via encrypted channel. You can view credential details in the Files and Documents tab under 'Credentials'. Let us know if you need anything else.", timestamp: "2026-06-15 10:30 AM" },
      { sender: "client", text: "Keys received and confirmed working! Closing ticket.", timestamp: "2026-06-15 10:55 AM" }
    ]
  }
];

export const INITIAL_FILES = [
  {
    id: "file-1",
    name: "PhoenixAI_Integration_Spec_v2.pdf",
    size: "4.8 MB",
    category: "Project Assets",
    uploadedBy: "Dr. Sarah Chen",
    ownerAvatar: "SC",
    date: "2026-06-10",
    folder: "Documentation",
    version: "v2.0",
    status: "Updated",
    isFavorite: true,
    history: [
      { version: "v2.0", date: "2026-06-10", author: "Dr. Sarah Chen", notes: "Added Token optimization metrics." },
      { version: "v1.1", date: "2026-05-18", author: "Dr. Sarah Chen", notes: "Initial architecture specifications layout." },
      { version: "v1.0", date: "2026-05-12", author: "Marcus Vance", notes: "Skeleton framework draft." }
    ]
  },
  {
    id: "file-2",
    name: "Acme_Model_FineTuning_Report.xlsx",
    size: "12.3 MB",
    category: "Project Assets",
    uploadedBy: "Dr. Sarah Chen",
    ownerAvatar: "SC",
    date: "2026-06-21",
    folder: "Reports",
    version: "v1.0",
    status: "Latest",
    isFavorite: false,
    history: [
      { version: "v1.0", date: "2026-06-21", author: "Dr. Sarah Chen", notes: "First iteration training loss curves & validation scores." }
    ]
  },
  {
    id: "file-3",
    name: "Staging_VPC_Configuration_Keys.txt",
    size: "1.2 KB",
    category: "Shared Folders",
    uploadedBy: "Liam Sterling",
    ownerAvatar: "LS",
    date: "2026-06-15",
    folder: "Credentials",
    version: "v1.0",
    status: "Shared",
    isFavorite: true,
    history: [
      { version: "v1.0", date: "2026-06-15", author: "Liam Sterling", notes: "Secure staging parameters." }
    ]
  },
  {
    id: "file-4",
    name: "Brand_Asset_Pack_Phoenix.zip",
    size: "45.0 MB",
    category: "Shared Folders",
    uploadedBy: "Elena Rostova",
    ownerAvatar: "ER",
    date: "2026-04-05",
    folder: "Design Files",
    version: "v1.0",
    status: "Shared",
    isFavorite: false,
    history: [
      { version: "v1.0", date: "2026-04-05", author: "Elena Rostova", notes: "High resolution logos, SVG icons, and typography guides." }
    ]
  },
  {
    id: "file-5",
    name: "Acme_Enterprise_Service_Agreement_Signed.pdf",
    size: "2.4 MB",
    category: "Legal Contracts",
    uploadedBy: "Marcus Vance",
    ownerAvatar: "MV",
    date: "2026-05-01",
    folder: "Contracts",
    version: "v1.2",
    status: "Shared",
    isFavorite: true,
    history: [
      { version: "v1.2", date: "2026-05-01", author: "Marcus Vance", notes: "Executed agreement counter-signed by Acme CFO." }
    ]
  },
  {
    id: "file-6",
    name: "Acme_FineTuned_Weights_LoRA.bin",
    size: "245.8 MB",
    category: "Model Assets",
    uploadedBy: "Dr. Sarah Chen",
    ownerAvatar: "SC",
    date: "2026-07-02",
    folder: "Assets",
    version: "v1.0",
    status: "Latest",
    isFavorite: false,
    history: [
      { version: "v1.0", date: "2026-07-02", author: "Dr. Sarah Chen", notes: "Stable version 1 LoRA model weights." }
    ]
  },
  {
    id: "file-7",
    name: "Archived_Model_V1_Weights.bin",
    size: "185.2 MB",
    category: "Model Assets",
    uploadedBy: "Dr. Sarah Chen",
    ownerAvatar: "SC",
    date: "2026-03-12",
    folder: "Assets",
    version: "v0.9-beta",
    status: "Archived",
    isFavorite: false,
    history: [
      { version: "v0.9-beta", date: "2026-03-12", author: "Dr. Sarah Chen", notes: "Obsolete beta model run weights." }
    ]
  }
];

export const INITIAL_MEETINGS = [
  {
    id: "meet-1",
    title: "Weekly AI Integration Sync",
    date: "2026-07-06",
    time: "10:30 AM",
    duration: "45 mins",
    host: "Dr. Sarah Chen",
    type: "Sprint Review",
    reminder: "Prepare model evaluation metrics and validation outputs."
  },
  {
    id: "meet-2",
    title: "Dashboard Sign-Off & UX Review",
    date: "2026-07-08",
    time: "02:00 PM",
    duration: "30 mins",
    host: "Elena Rostova",
    type: "Strategy Session",
    reminder: "Final walkthrough of the responsive charting features."
  },
  {
    id: "meet-3",
    title: "Dataproc Serverless Scaling & IAM Audit",
    date: "2026-07-15",
    time: "04:00 PM",
    duration: "60 mins",
    host: "Liam Sterling",
    type: "Technical Integration",
    reminder: "Audit billing parameters and cluster scaling thresholds."
  }
];

export const INITIAL_CHAT = [
  { id: "c1", sender: "Marcus Vance", text: "Hey team, the streaming API updates are now running in staging environment.", timestamp: "11:32 AM", project: "PhoenixAI Core LLM Integration" },
  { id: "c2", sender: "Elena Rostova", text: "Awesome! I am updating the charts mock data feed to use the live stream endpoint this afternoon.", timestamp: "11:45 AM", project: "SaaS Analytics Dashboard" },
  { id: "c3", sender: "Liam Sterling", text: "Great, keep in mind we have the IAM security audit meeting coming up next week. I uploaded staging VPC config files.", timestamp: "12:10 PM", project: "Automated Data Quality Agent" }
];

export const INITIAL_NOTIFICATIONS = [
  { id: "n1", type: "invoice", text: "New Invoice PHX-2026-004 has been generated and is awaiting payment.", time: "2 hours ago", read: false },
  { id: "n2", type: "support", text: "DevOps updated VPC Peering ticket: Waiting on ingress settings.", time: "3 hours ago", read: false },
  { id: "n3", type: "project", text: "Milestone 'Fine-tuning & LoRA setup' was marked COMPLETED for PhoenixAI Core.", time: "1 day ago", read: true }
];

export const INITIAL_PROFILE = {
  companyName: "Acme Enterprises Inc.",
  industry: "Enterprise AI & Operations",
  billingEmail: "billing@acme.com",
  contactPerson: "Jonathan Taylor (Director of Product)",
  phone: "+1 (555) 019-2834",
  address: "100 Innovation Way, Suite 400, San Francisco, CA 94105",
  notifications: {
    invoices: true,
    milestones: true,
    tickets: true,
    chat: true,
    meetings: true
  }
};
