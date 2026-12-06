import { ImpactMetric, LeadershipValue, PageRoute, PageSeoMeta, ServicePractice } from "../types/site";

export const COMPANY_INFO = {
  legalName: "Sesson Strategic Solutions LLC",
  shortName: "Sesson Strategic Solutions",
  tagline: "Mission-Focused. Results-Driven.",
  designation: "Veteran-Owned Small Business (VOSB)",
  headquarters: "National Capital Region · Northern Virginia",
  phone: "(703) 555-0194",
  email: "contact@sessonstrategic.com",
  responseSla: "1 Business Day",
  naicsCodes: [
    { code: "541611", label: "Administrative Management & General Management Consulting" },
    { code: "611430", label: "Professional and Management Development Training" },
    { code: "541612", label: "Human Resources Consulting Services" },
    { code: "541519", label: "Other Computer Related Services (Section 508 Accessibility)" },
  ],
};

export const PAGE_SEO: Record<PageRoute, PageSeoMeta> = {
  home: {
    title: "Sesson Strategic Solutions LLC | Mission-Focused Consulting",
    description:
      "Veteran-owned federal consulting firm delivering military training, Section 508 compliance, leadership development, and executive seminars.",
    path: "/",
  },
  about: {
    title: "About Us | Sesson Strategic Solutions LLC",
    description:
      "Learn about Sesson Strategic Solutions LLC, a veteran-owned consultancy grounded in military leadership, operational readiness, and federal accountability.",
    path: "/about",
  },
  services: {
    title: "Consulting Services | Sesson Strategic Solutions LLC",
    description:
      "Explore military training, Section 508 accessibility compliance, workforce readiness, and professional leadership seminars for government and enterprise teams.",
    path: "/services",
  },
  contact: {
    title: "Contact & Consultation | Sesson Strategic Solutions LLC",
    description:
      "Request a consultation or capability briefing with Sesson Strategic Solutions LLC for military training, Section 508 compliance, or executive seminars.",
    path: "/contact",
  },
};

export const HERO_MEDIA = {
  imageUrl: "/src/assets/images/about_leadership_team_1796548009146.jpg",
  imageAlt: "Senior veteran consulting executive leading a strategic operational briefing in a modern boardroom",
};

export const TARGET_SECTORS = [
  "Federal Government Agencies",
  "Department of Defense",
  "Military Commands & Units",
  "Prime Defense Contractors",
  "State & Local Agencies",
  "Educational Institutions",
  "Commercial Enterprises",
];

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    id: "military-training",
    indexNumber: "01",
    title: "Military Training & Operational Readiness",
    summary:
      "Structured curriculum design, staff synchronization, and mission-focused exercise development tailored for active commands, joint staff, and defense support organizations.",
    audience: "Department of Defense · Military Units · Prime Contractors",
    imageUrl: "/src/assets/images/service_military_readiness_1796548009472.jpg",
    imageAlt: "Defense operations staff and civilian instructors reviewing mission planning routes on a tactical display",
    offerings: [
      {
        title: "Leadership Development",
        description:
          "Command-level and mid-grade leader cohorts focused on ethical judgment, command climate, and decisive execution under pressure.",
        deliverable: "Custom Command Cohort Curriculum & After-Action Evaluations",
      },
      {
        title: "Mission Planning",
        description:
          "Structured operational planning frameworks aligning commander's intent, risk mitigation, and cross-functional staff coordination.",
        deliverable: "Standardized Planning SOPs & Decision Support Playbooks",
      },
      {
        title: "Readiness Training",
        description:
          "Unit and organizational readiness assessments paired with targeted pre-deployment and operational certification modules.",
        deliverable: "Unit Readiness Matrix & Qualification Tracking",
      },
      {
        title: "Staff Training",
        description:
          "Role-specific battle rhythm, briefing precision, and inter-agency staff synchronization training for headquarters personnel.",
        deliverable: "Staff Integration Workshops & Deskside Reference Guides",
      },
      {
        title: "Exercise Development",
        description:
          "End-to-end design, facilitation, and evaluation of tabletop exercises (TTX) and multi-echelon staff simulations.",
        deliverable: "Master Scenario Events List (MSEL) & After-Action Reports",
      },
      {
        title: "Workforce Development",
        description:
          "Civilian-military workforce upskilling that bridges technical execution with federal mission governance.",
        deliverable: "Competency Frameworks & Multi-Quarter Upskilling Roadmaps",
      },
    ],
    outcomes: [
      "Aligned with Joint Training System (JTS) and DoD instructional standards",
      "Facilitated by retired military leaders and certified defense educators",
      "Measurable pre- and post-training readiness benchmarks",
    ],
  },
  {
    id: "section-508",
    indexNumber: "02",
    title: "Section 508 Accessibility Compliance",
    summary:
      "Rigorous digital accessibility remediation, independent web audits, and agency compliance training ensuring full alignment with Revised Section 508 and WCAG 2.1 Level AA standards.",
    audience: "Federal Agencies · State & Local Government · Educational Institutions",
    imageUrl: "/src/assets/images/service_section_508_audit_1796548009816.jpg",
    imageAlt: "Accessibility specialist performing Section 508 document and web interface testing on a dual-monitor workstation",
    offerings: [
      {
        title: "Document Remediation",
        description:
          "Full structural tagging, reading order verification, alt-text authoring, and PDF/UA validation for complex federal publications, forms, and briefs.",
        deliverable: "Compliant PDF, Word, PowerPoint, and Excel Deliverables",
      },
      {
        title: "Compliance Training",
        description:
          "Hands-on workshops teaching agency authors, developers, and procurement officers how to produce accessible digital content at the source.",
        deliverable: "Role-Based Accessibility Training & Authoring Checklists",
      },
      {
        title: "Website Accessibility Reviews",
        description:
          "Manual assistive-technology testing (JAWS, NVDA, keyboard navigation) combined with automated WCAG 2.1 AA diagnostics.",
        deliverable: "Prioritized Defect Matrix & Remediation Code Guidance",
      },
      {
        title: "Accessibility Consulting",
        description:
          "Programmatic governance, VPAT / Accessibility Conformance Report (ACR) validation, and procurement compliance advisory.",
        deliverable: "Agency 508 Governance Plan & VPAT Verification Briefs",
      },
    ],
    outcomes: [
      "Verified against Trusted Tester methodology and WCAG 2.1 AA criteria",
      "Reduces legal, procurement, and audit remediation backlog risks",
      "Clear developer-ready remediation specifications and re-test sign-off",
    ],
  },
  {
    id: "professional-seminars",
    indexNumber: "03",
    title: "Professional Seminars & Workforce Development",
    summary:
      "High-impact executive seminars and organizational effectiveness programs built to strengthen leadership alignment, cross-functional communication, and measurable workforce performance.",
    audience: "Government Executives · Prime Contractors · Commercial Leadership",
    offerings: [
      {
        title: "Leadership Development",
        description:
          "Executive and emerging-leader seminars focused on strategic accountability, decision clarity, and leading distributed teams.",
        deliverable: "Interactive Executive Modules & 90-Day Action Plans",
      },
      {
        title: "Team Building",
        description:
          "Structured alignment sessions that resolve cross-department friction and establish shared operational norms.",
        deliverable: "Facilitated Team Charter & Operating Agreements",
      },
      {
        title: "Communication",
        description:
          "Executive briefing clarity, stakeholder persuasion, and high-stakes communication discipline for technical and operational leaders.",
        deliverable: "Briefing Frameworks & Practicum Coaching",
      },
      {
        title: "Workforce Readiness",
        description:
          "Onboarding acceleration, transition readiness, and adaptive skill development for evolving agency and enterprise mandates.",
        deliverable: "Role Readiness Curricula & Competency Assessments",
      },
      {
        title: "Organizational Effectiveness",
        description:
          "Process diagnostics, leadership cadence redesign, and change-management advisory to improve institutional throughput.",
        deliverable: "Organizational Diagnostic & Implementation Playbook",
      },
    ],
    outcomes: [
      "Tailored to public-sector governance and enterprise operating realities",
      "Delivered onsite nationwide or via live instructor-led virtual cohorts",
      "Action-oriented toolkits built for immediate workplace application",
    ],
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: "100%",
    label: "Section 508 Audit Verification",
    context: "1,400+ federal documents and web portals remediated and verified to WCAG 2.1 AA standards.",
  },
  {
    value: "42+",
    label: "Command & Staff Exercises",
    context: "Multi-echelon readiness exercises and mission planning curricula delivered over 36 months.",
  },
  {
    value: "98%",
    label: "Executive Seminar Rating",
    context: "Post-engagement leadership effectiveness and applicability scores across agency cohorts.",
  },
  {
    value: "24 hr",
    label: "Contracting Response SLA",
    context: "Dedicated principal response within one business day for RFIs, RFPs, and task orders.",
  },
];

export const LEADERSHIP_VALUES: LeadershipValue[] = [
  {
    index: "01",
    title: "Mission Clarity First",
    description:
      "Every engagement begins with the commander's or agency executive's end state. We strip away consulting theater and focus strictly on operational readiness and measurable outcomes.",
  },
  {
    index: "02",
    title: "Veteran-Owned Discipline",
    description:
      "Founded on military leadership standards, our methodology brings precision planning, structured execution, and unshakeable accountability to every federal and enterprise engagement.",
  },
  {
    index: "03",
    title: "Standards-Based Compliance",
    description:
      "Whether aligning with Joint Training doctrine or Revised Section 508 technical mandates, our deliverables withstand rigorous independent audit and contracting officer scrutiny.",
  },
  {
    index: "04",
    title: "Dependable Execution",
    description:
      "Prime contractors and government program managers rely on Sesson Strategic Solutions LLC to deliver on schedule, within scope, and with senior-level continuity.",
  },
];
