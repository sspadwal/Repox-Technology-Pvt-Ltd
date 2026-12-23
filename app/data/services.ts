export type ServiceIconName =
  | "Building2"
  | "Compass"
  | "Cpu"
  | "GraduationCap"
  | "ShieldCheck"
  | "Users"
  | "Layers";

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  iconName: ServiceIconName;
  image: string;
  imagePosition: string;
  overview: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  outcomes: string[];
  steps: {
    step: string;
    title: string;
    description: string;
  }[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "gcc-outsourcing",
    title: "GCC & Outsourcing",
    description:
      "Set up, run, and scale your own Global Capability Centre without the guesswork.",
    iconName: "Building2",
    image: "/services/gcc.jpg",
    imagePosition: "object-[50%_20%]",
    overview:
      "We help organisations design, launch, and operate Global Capability Centres and dedicated delivery teams across India and ANZ. From legal setup and workspace planning to hiring, governance, and day-to-day operations, our model gives you full control and transparency from day one.",
    capabilities: [
      {
        title: "GCC Strategy & Location Planning",
        description:
          "Assess talent availability, operating models, compliance requirements, and hub selection before you commit.",
      },
      {
        title: "Entity Setup & Infrastructure",
        description:
          "Coordinate workspace, IT hardware, network connectivity, and vendor onboarding for a smooth launch.",
      },
      {
        title: "Dedicated Team Hiring & Onboarding",
        description:
          "Build engineering, security, and operations pods aligned with your culture, standards, and delivery goals.",
      },
      {
        title: "Operations & Governance",
        description:
          "Ongoing HR coordination, delivery reporting, and scalable management models tailored to your roadmap.",
      },
    ],
    outcomes: [
      "Faster time-to-launch with fewer operational bottlenecks",
      "Transparent operating costs and clear governance",
      "Teams integrated directly into your engineering workflows",
      "Flexible Build-Operate-Transfer or managed engagement options",
    ],
    steps: [
      {
        step: "01",
        title: "Plan & Blueprint",
        description:
          "Define team structure, skills, budget, and governance model aligned to your business targets.",
      },
      {
        step: "02",
        title: "Build & Launch",
        description:
          "Stand up infrastructure, hire core leadership and engineers, and establish delivery cadences.",
      },
      {
        step: "03",
        title: "Operate & Scale",
        description:
          "Grow capability steadily while maintaining quality, retention, and full operational visibility.",
      },
    ],
  },
  {
    slug: "strategy-consulting",
    title: "Strategy & Consulting",
    description:
      "Turning business goals into a technology roadmap you can actually execute.",
    iconName: "Compass",
    image: "/services/consulting.jpg",
    imagePosition: "object-center",
    overview:
      "Technology strategy only delivers value when it translates into practical execution. Our consultants work alongside your leadership and engineering teams to evaluate current systems, eliminate bottlenecks, and chart a clear, vendor-neutral modernisation roadmap.",
    capabilities: [
      {
        title: "IT & Digital Roadmapping",
        description:
          "Prioritise initiatives around business impact, budget, risk, and realistic delivery timelines.",
      },
      {
        title: "Architecture Reviews",
        description:
          "Identify technical debt, integration gaps, and scalability constraints across existing platforms.",
      },
      {
        title: "Vendor-Neutral Advisory",
        description:
          "Evaluate cloud providers, platforms, and tooling objectively based on fit rather than resale incentives.",
      },
      {
        title: "Transformation Governance",
        description:
          "Support executive stakeholders with clear delivery milestones, risk tracking, and change alignment.",
      },
    ],
    outcomes: [
      "Clear priorities across short- and long-term investments",
      "Reduced risk on complex platform or cloud transitions",
      "Stronger alignment between business and engineering teams",
      "Actionable plans backed by delivery-experienced practitioners",
    ],
    steps: [
      {
        step: "01",
        title: "Assess Current State",
        description:
          "Audit platforms, processes, skills, and constraints across key stakeholders.",
      },
      {
        step: "02",
        title: "Design Target Roadmap",
        description:
          "Sequence practical milestones with clear ownership, dependencies, and risk controls.",
      },
      {
        step: "03",
        title: "Guide Execution",
        description:
          "Stay engaged through delivery to adapt decisions as your environment evolves.",
      },
    ],
  },
  {
    slug: "ai-automation-data",
    title: "AI Automation & Data",
    description: "Automation and AI built for real workflows, not demos.",
    iconName: "Cpu",
    image: "/services/ai.jpg",
    imagePosition: "object-center",
    overview:
      "We help businesses move beyond proof-of-concepts to reliable AI, workflow automation, and data foundations that teams use every day. Every solution is designed with security, accuracy, human oversight, and measurable operational value built in.",
    capabilities: [
      {
        title: "Workflow & Process Automation",
        description:
          "Automate repetitive operational tasks across CRM, ERP, support, and internal back-office systems.",
      },
      {
        title: "Applied AI Assistants",
        description:
          "Build practical copilots, document processing pipelines, and knowledge search tailored to your data.",
      },
      {
        title: "Data Engineering & Integration",
        description:
          "Connect fragmented sources into clean, reliable pipelines ready for analytics and reporting.",
      },
      {
        title: "Governance & Responsible AI",
        description:
          "Put access controls, evaluation checks, and data privacy safeguards around every production workflow.",
      },
    ],
    outcomes: [
      "Less manual effort spent on repeatable operational work",
      "Cleaner, more trustworthy data for everyday decisions",
      "Practical AI deployments with human-in-the-loop controls",
      "Clear focus on usability, security, and maintainability",
    ],
    steps: [
      {
        step: "01",
        title: "Identify High-Value Cases",
        description:
          "Target workflows where automation saves real time and data readiness supports reliable results.",
      },
      {
        step: "02",
        title: "Build & Validate",
        description:
          "Engineer integrations, prompts, and data pipelines tested against real edge cases.",
      },
      {
        step: "03",
        title: "Deploy & Monitor",
        description:
          "Roll out safely with training, monitoring, and ongoing accuracy tuning.",
      },
    ],
  },
  {
    slug: "education-training",
    title: "Education & Training",
    description:
      "Structured learning programs that build technology and security capability in-house.",
    iconName: "GraduationCap",
    image: "/services/corporate_training.jpg",
    imagePosition: "object-[50%_25%]",
    overview:
      "Great technology only works when your teams know how to use and secure it. We design hands-on corporate training and upskilling programs that strengthen engineering, cloud, AI, and cybersecurity capability across your organisation.",
    capabilities: [
      {
        title: "Cloud & Engineering Upskilling",
        description:
          "Role-based workshops covering modern development practices, cloud platforms, and DevOps workflows.",
      },
      {
        title: "Cyber Security Awareness",
        description:
          "Practical training that helps employees recognise threats and follow secure day-to-day habits.",
      },
      {
        title: "AI Literacy & Adoption",
        description:
          "Equip business and technical teams to use AI tools responsibly, accurately, and effectively.",
      },
      {
        title: "Custom Cohort Programs",
        description:
          "Curriculum tailored to your stack, compliance needs, and team skill levels with hands-on labs.",
      },
    ],
    outcomes: [
      "Stronger internal capability and reduced external dependency",
      "Higher confidence when adopting new platforms and tools",
      "Improved security awareness across non-technical teams",
      "Training grounded in real delivery scenarios, not generic slides",
    ],
    steps: [
      {
        step: "01",
        title: "Skill Gap Assessment",
        description:
          "Map current team capabilities against the roles and technologies you need next.",
      },
      {
        step: "02",
        title: "Tailored Delivery",
        description:
          "Run instructor-led workshops, labs, and guided exercises matched to your schedule.",
      },
      {
        step: "03",
        title: "Reinforce & Apply",
        description:
          "Follow up with practical playbooks, assessments, and team readiness reviews.",
      },
    ],
  },
  {
    slug: "cyber-security",
    title: "Cyber Security",
    description:
      "Practical security that reduces risk without slowing your business down.",
    iconName: "ShieldCheck",
    image: "/services/cyber.jpg",
    imagePosition: "object-center",
    overview:
      "Security shouldn't be an afterthought or a blocker to delivery. We help organisations strengthen their defenses with pragmatic planning, continuous risk visibility, identity and cloud hardening, and incident readiness designed for modern teams.",
    capabilities: [
      {
        title: "Security Posture Assessments",
        description:
          "Identify vulnerabilities, misconfigurations, and compliance gaps across cloud, network, and apps.",
      },
      {
        title: "Cloud & Identity Hardening",
        description:
          "Enforce least-privilege access, MFA, network segmentation, and secure baseline configurations.",
      },
      {
        title: "Monitoring & Risk Response",
        description:
          "Improve threat detection, alerting hygiene, and documented incident response playbooks.",
      },
      {
        title: "Governance & Compliance Support",
        description:
          "Prepare policies, controls, and evidence aligned with industry and enterprise expectations.",
      },
    ],
    outcomes: [
      "Clear visibility into your highest-priority security risks",
      "Hardened environments with minimal friction for teams",
      "Stronger readiness to respond quickly when incidents occur",
      "Security practices embedded into everyday engineering",
    ],
    steps: [
      {
        step: "01",
        title: "Assess & Prioritise",
        description:
          "Uncover real exposures and rank remediation steps by business impact.",
      },
      {
        step: "02",
        title: "Harden & Protect",
        description:
          "Implement practical controls across identities, endpoints, cloud, and workflows.",
      },
      {
        step: "03",
        title: "Monitor & Improve",
        description:
          "Review posture continuously as threats, regulations, and systems change.",
      },
    ],
  },
  {
    slug: "talent-augmentation",
    title: "Talent & Augmentation",
    description:
      "On-demand engineering and consulting talent that plugs straight into your team.",
    iconName: "Users",
    image: "/services/talent.jpg",
    imagePosition: "object-center",
    overview:
      "When delivery timelines are tight, finding the right specialists shouldn't take months. We provide vetted engineers, architects, security practitioners, and project leads who integrate directly into your workflows and time zones.",
    capabilities: [
      {
        title: "Software & Cloud Engineers",
        description:
          "Full-stack, backend, frontend, DevOps, and cloud specialists ready to contribute in your stack.",
      },
      {
        title: "Data & AI Specialists",
        description:
          "Data engineers, analysts, and automation developers to accelerate modernisation initiatives.",
      },
      {
        title: "Cyber Security Talent",
        description:
          "Experienced analysts and security engineers to strengthen audits, hardening, and operations.",
      },
      {
        title: "Flexible Engagement Models",
        description:
          "Scale individual specialists or complete pods up and down as project priorities shift.",
      },
    ],
    outcomes: [
      "Faster access to hard-to-find technical specialists",
      "Seamless collaboration inside your tools and standups",
      "Ability to flex capacity without long-term overhead",
      "Reliable talent vetted for both skill and communication",
    ],
    steps: [
      {
        step: "01",
        title: "Define the Role",
        description:
          "Align on technical depth, team culture, overlap hours, and delivery outcomes.",
      },
      {
        step: "02",
        title: "Select & Onboard",
        description:
          "Interview curated candidates quickly and integrate them into your workflow.",
      },
      {
        step: "03",
        title: "Support & Scale",
        description:
          "Stay connected through regular check-ins and adjust capacity as needs evolve.",
      },
    ],
  },
  {
    slug: "technology-solutions",
    title: "Technology Solutions",
    description:
      "Implementation and support across the platforms your business already runs on.",
    iconName: "Layers",
    image: "/services/technology.jpg",
    imagePosition: "object-[50%_62%]",
    overview:
      "From cloud migrations and platform integrations to ongoing application support, we help businesses implement, modernise, and maintain the core technology systems their teams depend on every day.",
    capabilities: [
      {
        title: "Platform Implementation",
        description:
          "Deploy and configure enterprise platforms cleanly with documentation and team handover.",
      },
      {
        title: "Systems Integration",
        description:
          "Connect APIs, databases, and SaaS tools so information flows reliably across departments.",
      },
      {
        title: "Cloud Migration & Modernisation",
        description:
          "Move legacy workloads safely with minimal downtime and clean operational architecture.",
      },
      {
        title: "Ongoing Support & Maintenance",
        description:
          "Keep critical systems stable with proactive monitoring, updates, and responsive troubleshooting.",
      },
    ],
    outcomes: [
      "More reliable systems with fewer manual workarounds",
      "Smooth integrations across existing business tools",
      "Lower disruption during upgrades and migrations",
      "Dependable ongoing support as your usage grows",
    ],
    steps: [
      {
        step: "01",
        title: "Scope & Design",
        description:
          "Map existing systems, integration touchpoints, and acceptance criteria.",
      },
      {
        step: "02",
        title: "Implement & Test",
        description:
          "Build, migrate, and validate thoroughly before switching production traffic.",
      },
      {
        step: "03",
        title: "Support & Optimise",
        description:
          "Monitor performance and continue improving reliability over time.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
