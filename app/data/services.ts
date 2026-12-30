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
  homeTitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  homeDescription: string;
  description: string;
  iconName: ServiceIconName;
  image: string;
  imagePosition: string;
  imageAlt: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  whyItMatters: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    impactTitle: string;
    impacts: string[];
  };
  capabilitiesEyebrow: string;
  capabilitiesHeading: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  coverage: {
    eyebrow: string;
    heading: string;
    items: {
      area: string;
      description: string;
    }[];
  };
  approachEyebrow: string;
  approachHeading: string;
  steps: {
    step: string;
    title: string;
    description: string;
  }[];
  outcomes: string[];
  whyChoose: {
    title: string;
    description: string;
  }[];
  cta: {
    eyebrow: string;
    heading: string;
    description: string;
  };
}

export const servicesData: ServiceItem[] = [
  {
    slug: "cyber-security",
    title: "Cybersecurity Solutions",
    homeTitle: "Cybersecurity Solutions",
    seoTitle:
      "Cybersecurity Solutions & Risk Protection Services",
    seoDescription:
      "Protect critical systems, cloud infrastructure, identities, and sensitive data with REPOX Technology's proactive cybersecurity assessments, hardening, monitoring, and compliance services.",
    keywords: [
      "cybersecurity solutions",
      "cybersecurity services",
      "cloud security",
      "vulnerability management",
      "identity and access management",
      "security posture assessment",
      "incident response readiness",
      "REPOX Technology",
    ],
    homeDescription:
      "Protect critical systems, data, and digital assets against evolving cyber threats.",
    description:
      "Proactive cybersecurity services that protect systems, data, identities, and business operations.",
    iconName: "ShieldCheck",
    image: "/services/cyber.jpg",
    imagePosition: "object-[50%_35%]",
    imageAlt:
      "Security engineer analyzing system logs and infrastructure telemetry on dual monitors",
    overviewHeading: "Protect your business against evolving cyber threats",
    overviewParagraphs: [
      "Cyber threats are becoming more targeted, affecting organizations of every size across cloud, hybrid, and on-premise environments. REPOX Technology helps you build strong security foundations through practical risk assessments, engineering hardening, identity governance, and continuous improvement.",
      "From securing infrastructure and applications to protecting cloud workloads and privileged access, our services focus on the systems your teams depend on every day.",
      "We pair technical remediation with clear priorities so your organization reduces exposure without slowing down product delivery or daily operations.",
    ],
    whyItMatters: {
      eyebrow: "Why Cybersecurity Matters",
      heading: "Security challenges are evolving faster than legacy defenses",
      paragraphs: [
        "Modern businesses depend on interconnected cloud platforms, APIs, remote endpoints, and third-party services. Every new integration expands the attack surface.",
        "A proactive cybersecurity program helps your organization detect exposures early, prevent disruptive incidents, and recover quickly when threats emerge.",
      ],
      impactTitle: "A cyber incident can directly disrupt:",
      impacts: [
        "Core business operations and uptime",
        "Customer trust and brand credibility",
        "Sensitive business and customer data",
        "Regulatory and audit compliance",
        "Financial continuity and partner confidence",
      ],
    },
    capabilitiesEyebrow: "Cybersecurity Capabilities",
    capabilitiesHeading: "Practical protection across your digital estate",
    capabilities: [
      {
        title: "Security Posture Assessment",
        description:
          "Evaluate your current security position across infrastructure, applications, cloud environments, and operational controls.",
      },
      {
        title: "Vulnerability Management",
        description:
          "Discover, prioritize, and remediate weaknesses across servers, codebases, and networks before attackers exploit them.",
      },
      {
        title: "Cloud Security Hardening",
        description:
          "Secure AWS, Azure, and GCP environments with clean IAM boundaries, network segmentation, encryption, and posture guardrails.",
      },
      {
        title: "Identity & Access Management",
        description:
          "Protect accounts and sensitive systems using MFA, SSO, role-based access, and least-privilege controls.",
      },
      {
        title: "Threat Monitoring & Detection",
        description:
          "Improve visibility across logs, endpoints, and cloud events so suspicious activity is identified and investigated quickly.",
      },
      {
        title: "Incident Response Readiness",
        description:
          "Establish clear escalation runbooks, containment playbooks, and backup recovery checks before an incident occurs.",
      },
      {
        title: "Security Governance & Compliance",
        description:
          "Align policies, technical controls, and audit documentation with standards such as ISO 27001, SOC 2, and Essential Eight.",
      },
    ],
    coverage: {
      eyebrow: "Security Areas We Cover",
      heading: "Protection across applications, infrastructure, and people",
      items: [
        {
          area: "Application Security",
          description:
            "Secure web apps, APIs, and release pipelines through architecture review, dependency checks, and vulnerability remediation.",
        },
        {
          area: "Cloud Security",
          description:
            "Harden cloud accounts, containers, storage, and IAM policies with continuous configuration checks.",
        },
        {
          area: "Network Security",
          description:
            "Strengthen perimeter defenses, zero-trust segmentation, VPNs, and firewall governance.",
        },
        {
          area: "Endpoint Security",
          description:
            "Protect laptops, workstations, and servers with EDR visibility, patching discipline, and device policies.",
        },
        {
          area: "Data Security",
          description:
            "Protect sensitive records with encryption at rest and in transit, access auditing, and backup resilience.",
        },
        {
          area: "Identity Security",
          description:
            "Eliminate standing privilege risks with hardened authentication, session controls, and access reviews.",
        },
      ],
    },
    approachEyebrow: "Our Security Approach",
    approachHeading: "A disciplined four-stage path to stronger resilience",
    steps: [
      {
        step: "01",
        title: "Assess",
        description:
          "Map your current environment, uncover real exposures, and prioritize risks by business impact.",
      },
      {
        step: "02",
        title: "Strengthen",
        description:
          "Implement practical controls across identities, cloud infrastructure, applications, and endpoints.",
      },
      {
        step: "03",
        title: "Monitor",
        description:
          "Build clear alerting, logging, and telemetry so emerging threats are caught early.",
      },
      {
        step: "04",
        title: "Improve",
        description:
          "Review posture continuously as your platforms, team, and threat landscape evolve.",
      },
    ],
    outcomes: [
      "Clear visibility into your highest-priority security risks",
      "Hardened environments with minimal friction for engineering teams",
      "Stronger readiness to contain and recover from incidents",
      "Security controls embedded directly into delivery workflows",
    ],
    whyChoose: [
      {
        title: "Security-first mindset",
        description:
          "We treat security as an architectural foundation, not a last-minute checklist.",
      },
      {
        title: "Engineering-backed execution",
        description:
          "Every recommendation comes with practical remediation steps your teams can actually ship.",
      },
      {
        title: "Business-aware controls",
        description:
          "We protect critical operations without introducing unnecessary bottlenecks.",
      },
      {
        title: "Vendor-neutral advice",
        description:
          "We recommend controls and tools based on your architecture and risk profile, not resale quotas.",
      },
      {
        title: "Cross-timezone delivery",
        description:
          "Seamless collaboration across Australia, India, and global client teams.",
      },
    ],
    cta: {
      eyebrow: "Ready to strengthen your cybersecurity?",
      heading: "Protect your business before threats become incidents",
      description:
        "Speak with REPOX Technology to assess your current security posture and prioritize practical next steps.",
    },
  },
  {
    slug: "strategy-consulting",
    title: "Security Consulting & Strategy",
    homeTitle: "Security Consulting & Strategy",
    seoTitle:
      "Cybersecurity Consulting, Risk Strategy & Advisory Services",
    seoDescription:
      "Align cybersecurity governance, architecture reviews, and risk roadmaps with your business goals through REPOX Technology's vendor-neutral security consulting.",
    keywords: [
      "security consulting",
      "cybersecurity strategy",
      "security architecture review",
      "cyber risk roadmap",
      "virtual CISO advisory",
      "vendor-neutral security consulting",
      "IT security governance",
      "REPOX Technology",
    ],
    homeDescription:
      "Build a stronger security roadmap aligned with your business goals and risks.",
    description:
      "Turning business priorities and risk realities into an actionable security roadmap.",
    iconName: "Compass",
    image: "/services/consulting.jpg",
    imagePosition: "object-center",
    imageAlt:
      "Technology and security consultants reviewing a strategic architecture roadmap with leadership",
    overviewHeading: "Build a security roadmap your teams can execute",
    overviewParagraphs: [
      "Security strategy only creates value when it connects board-level risk priorities to day-to-day engineering execution. Without a clear roadmap, teams end up with overlapping tools, unresolved gaps, and reactive spending.",
      "REPOX Technology partners with founders, CTOs, and enterprise leaders to evaluate current systems, clarify regulatory and customer obligations, and design a phased security strategy grounded in real delivery capacity.",
      "Whether you are scaling into enterprise markets, modernizing legacy platforms, or establishing formal security governance, we help you invest in the controls that reduce risk most effectively.",
    ],
    whyItMatters: {
      eyebrow: "Why Security Strategy Matters",
      heading: "Ad-hoc security tools cannot replace a cohesive plan",
      paragraphs: [
        "Buying disconnected tools without clear ownership or architectural alignment leaves blind spots across identities, vendors, and production workflows.",
        "A risk-led strategy gives leadership predictable budgets, clear accountability, and measurable security maturity milestones.",
      ],
      impactTitle: "Clear security strategy helps prevent:",
      impacts: [
        "Wasted spend on overlapping security tools",
        "Blocked enterprise deals due to security questionnaires",
        "Unclear ownership during audits or incidents",
        "Shadow IT and unmanaged third-party risk",
        "Reactive firefighting before compliance deadlines",
      ],
    },
    capabilitiesEyebrow: "Consulting Capabilities",
    capabilitiesHeading: "Strategic clarity backed by real engineering context",
    capabilities: [
      {
        title: "Cybersecurity Risk Roadmapping",
        description:
          "Sequence high-impact security initiatives around business goals, budget, and delivery timelines.",
      },
      {
        title: "Security Architecture Reviews",
        description:
          "Examine cloud, application, API, and network designs to uncover structural risks before launch or scale.",
      },
      {
        title: "Governance & Policy Design",
        description:
          "Build practical security policies, access standards, and incident playbooks that teams actually follow.",
      },
      {
        title: "Vendor-Neutral Tool Selection",
        description:
          "Evaluate SIEM, EDR, IAM, and cloud security platforms objectively based on fit, cost, and team bandwidth.",
      },
      {
        title: "Third-Party & Vendor Risk",
        description:
          "Establish clear security due-diligence criteria for SaaS providers, partners, and delivery vendors.",
      },
      {
        title: "Enterprise Readiness Advisory",
        description:
          "Prepare security documentation, trust posture, and control evidence for enterprise customer assessments.",
      },
    ],
    coverage: {
      eyebrow: "Advisory Focus Areas",
      heading: "Guidance across leadership, architecture, and compliance",
      items: [
        {
          area: "Executive Risk Alignment",
          description:
            "Translate technical vulnerabilities and architecture gaps into clear business risk metrics for leadership.",
        },
        {
          area: "Cloud & Platform Modernization",
          description:
            "Embed zero-trust, identity boundaries, and secure-by-design patterns into migration plans.",
        },
        {
          area: "Compliance Frameworks",
          description:
            "Map realistic pathways toward ISO 27001, SOC 2, Essential Eight, and sector-specific obligations.",
        },
        {
          area: "Security Operating Model",
          description:
            "Define roles, escalation paths, and shared responsibility between internal teams and partners.",
        },
      ],
    },
    approachEyebrow: "Our Advisory Process",
    approachHeading: "From risk discovery to guided execution",
    steps: [
      {
        step: "01",
        title: "Discover",
        description:
          "Review your business model, existing architecture, customer requirements, and current control gaps.",
      },
      {
        step: "02",
        title: "Prioritize",
        description:
          "Rank risks by likelihood and operational impact so urgent exposures are addressed first.",
      },
      {
        step: "03",
        title: "Roadmap",
        description:
          "Deliver a quarter-by-quarter security plan with clear owners, tooling choices, and success criteria.",
      },
      {
        step: "04",
        title: "Guide",
        description:
          "Stay engaged as an advisor through implementation, architecture changes, and audits.",
      },
    ],
    outcomes: [
      "A prioritized, realistic cybersecurity roadmap tied to business goals",
      "Faster enterprise sales cycles with clearer security documentation",
      "Reduced architectural debt on new cloud and AI initiatives",
      "Confident investment decisions backed by vendor-neutral guidance",
    ],
    whyChoose: [
      {
        title: "Practitioner-led advice",
        description:
          "Our consultants come from hands-on security and engineering delivery, not slide-only advisory.",
      },
      {
        title: "Zero vendor lock-in",
        description:
          "We have no hardware or software resale bias - we recommend what fits your stack.",
      },
      {
        title: "Right-sized for your stage",
        description:
          "We tailor governance for growing companies as well as complex multi-region enterprises.",
      },
      {
        title: "Execution ready",
        description:
          "Roadmaps translate directly into engineering tickets, policies, and measurable milestones.",
      },
      {
        title: "Global delivery perspective",
        description:
          "Experience supporting distributed teams across Australia, India, and international markets.",
      },
    ],
    cta: {
      eyebrow: "Ready to align strategy with security?",
      heading: "Turn security uncertainty into a clear execution plan",
      description:
        "Talk with REPOX consultants to review your current architecture, risk priorities, and roadmap.",
    },
  },
  {
    slug: "ai-automation-data",
    title: "AI Security & Automation",
    homeTitle: "AI Security & Automation",
    seoTitle:
      "AI Security, SecOps Automation & Responsible Data Workflows",
    seoDescription:
      "Secure AI adoption and automate security operations with REPOX Technology - covering AI governance, prompt and data safeguards, triage automation, and reliable data pipelines.",
    keywords: [
      "AI security",
      "security automation",
      "SecOps automation",
      "responsible AI governance",
      "LLM security",
      "automated threat triage",
      "data security pipelines",
      "REPOX Technology",
    ],
    homeDescription:
      "Use intelligent solutions to improve security operations and accelerate response.",
    description:
      "AI-assisted security workflows, intelligent automation, and governed data pipelines built for real operations.",
    iconName: "Cpu",
    image: "/services/ai.jpg",
    imagePosition: "object-center",
    imageAlt:
      "Software and security engineers building governed AI automation workflows",
    overviewHeading: "Accelerate security operations and adopt AI safely",
    overviewParagraphs: [
      "Organizations face two urgent challenges with AI and automation: using intelligent workflows to reduce manual security noise, and ensuring internal AI tools do not leak sensitive data or bypass access controls.",
      "REPOX Technology builds practical AI security and automation solutions designed for production reliability. We help teams automate alert enrichment, vulnerability triage, and compliance evidence gathering while putting strong privacy and governance guardrails around enterprise AI.",
      "Every workflow is engineered with human oversight, role-based data boundaries, and auditable execution - never fragile demos.",
    ],
    whyItMatters: {
      eyebrow: "Why AI Security & Automation Matter",
      heading: "Speed without guardrails creates new operational risk",
      paragraphs: [
        "Security teams are overwhelmed by repetitive alerts and manual ticket routing, while employees increasingly adopt generative AI tools faster than governance can keep up.",
        "Combining disciplined SecOps automation with governed AI architectures lets your business move faster while keeping sensitive data protected.",
      ],
      impactTitle: "Uncontrolled AI and manual workflows risk:",
      impacts: [
        "Sensitive company or client data entering public models",
        "Alert fatigue causing critical threats to be missed",
        "Slow incident triage and repetitive manual reporting",
        "Inconsistent access controls across data pipelines",
        "Shadow AI usage outside organizational visibility",
      ],
    },
    capabilitiesEyebrow: "AI & Automation Capabilities",
    capabilitiesHeading: "Intelligent workflows engineered with security built in",
    capabilities: [
      {
        title: "Security Operations Automation",
        description:
          "Automate alert enrichment, log correlation, ticket routing, and repetitive triage workflows across your security stack.",
      },
      {
        title: "Enterprise AI Guardrails & Governance",
        description:
          "Implement access controls, PII redaction, prompt safeguards, and usage auditing for internal LLM and copilot deployments.",
      },
      {
        title: "AI Risk & Readiness Assessments",
        description:
          "Evaluate model access, training data exposure, prompt injection risks, and vendor AI compliance before rollout.",
      },
      {
        title: "Secure Data Pipelines",
        description:
          "Connect logs, telemetry, and operational systems into clean, permission-aware pipelines for analytics and detection.",
      },
      {
        title: "Automated Compliance Evidence",
        description:
          "Streamline recurring control checks, configuration reporting, and audit evidence collection.",
      },
      {
        title: "Custom Internal Copilots",
        description:
          "Build private, citation-backed knowledge assistants scoped strictly to user permissions and approved repositories.",
      },
    ],
    coverage: {
      eyebrow: "Where We Apply AI & Automation",
      heading: "Practical intelligence across defense, data, and governance",
      items: [
        {
          area: "SecOps & Triage",
          description:
            "Reduce response time by automating context gathering across cloud logs, identity events, and endpoints.",
        },
        {
          area: "LLM & Copilot Security",
          description:
            "Enforce data isolation, prompt filtering, and least-privilege retrieval so internal AI respects permissions.",
        },
        {
          area: "Vulnerability Prioritization",
          description:
            "Correlate scanner outputs with asset criticality to surface the exposures that actually matter.",
        },
        {
          area: "Data Privacy & Telemetry",
          description:
            "Ensure sensitive data is masked, encrypted, and logged cleanly across automated workflows.",
        },
      ],
    },
    approachEyebrow: "Our Delivery Process",
    approachHeading: "Safe, measurable automation from pilot to production",
    steps: [
      {
        step: "01",
        title: "Identify",
        description:
          "Pinpoint high-volume security or operational bottlenecks and map data sensitivity boundaries.",
      },
      {
        step: "02",
        title: "Design",
        description:
          "Architect deterministic automations and permission-scoped AI components with human-in-the-loop checkpoints.",
      },
      {
        step: "03",
        title: "Validate",
        description:
          "Test accuracy, edge cases, prompt resilience, and failure handling before touching production systems.",
      },
      {
        step: "04",
        title: "Operate",
        description:
          "Deploy with continuous monitoring, audit logging, and clear fallback controls.",
      },
    ],
    outcomes: [
      "Faster triage and response to security and operational events",
      "Safe internal AI adoption without exposing confidential data",
      "Fewer hours lost to repetitive manual checks and reporting",
      "Clean, auditable pipelines built on existing infrastructure",
    ],
    whyChoose: [
      {
        title: "Security and AI unified",
        description:
          "We design AI systems with threat modeling and data access governance from day one.",
      },
      {
        title: "Production discipline",
        description:
          "We prioritize reliability, observability, and maintainability over flashy prototypes.",
      },
      {
        title: "Works with your stack",
        description:
          "Integrates cleanly with your existing cloud, SIEM, ticketing, and identity providers.",
      },
      {
        title: "Human oversight by design",
        description:
          "Critical security and business decisions stay reviewable and reversible.",
      },
      {
        title: "Measurable efficiency",
        description:
          "Every workflow targets concrete time savings and faster response metrics.",
      },
    ],
    cta: {
      eyebrow: "Ready to automate securely?",
      heading: "Put intelligent, governed automation to work for your team",
      description:
        "Speak with REPOX Technology about securing your AI adoption or automating high-effort security workflows.",
    },
  },
  {
    slug: "education-training",
    title: "Security Training & Awareness",
    homeTitle: "Security Training & Awareness",
    seoTitle:
      "Cybersecurity Training, Phishing Awareness & Secure Engineering Upskilling",
    seoDescription:
      "Build human cyber resilience with REPOX Technology's role-based security awareness, secure coding workshops, AI safety training, and incident tabletop exercises.",
    keywords: [
      "security training",
      "cybersecurity awareness training",
      "secure coding training",
      "phishing awareness",
      "corporate cybersecurity workshops",
      "AI security training",
      "tabletop exercises",
      "REPOX Technology",
    ],
    homeDescription:
      "Empower teams with the knowledge to identify and prevent cyber risks.",
    description:
      "Structured, practical learning programs that build real security capability across your organization.",
    iconName: "GraduationCap",
    image: "/services/corporate_training.jpg",
    imagePosition: "object-[50%_25%]",
    imageAlt:
      "Instructor leading an interactive corporate cybersecurity and engineering training session",
    overviewHeading: "Turn your workforce into your strongest line of defense",
    overviewParagraphs: [
      "Strong tools and architecture only go so far if everyday habits leave doors open. From phishing and social engineering to misconfigured cloud permissions and unsafe AI prompts, human decisions sit at the center of modern cyber risk.",
      "REPOX Technology delivers practical security training and technical upskilling tailored to each audience - from executives and business staff to software developers and cloud engineers.",
      "Instead of generic, forgettable slide decks, we run scenario-driven workshops, hands-on labs, and realistic simulations grounded in the systems your teams use every day.",
    ],
    whyItMatters: {
      eyebrow: "Why Security Training Matters",
      heading: "Most breaches start with an everyday human interaction",
      paragraphs: [
        "Attackers routinely target employees with convincing phishing, credential harvesting, business email compromise, and urgent social engineering.",
        "Regular, role-relevant training builds instinctive caution across non-technical staff while equipping engineers to write and deploy safer systems.",
      ],
      impactTitle: "Practical training reduces risk from:",
      impacts: [
        "Phishing, credential theft, and impersonation scams",
        "Accidental sharing of sensitive data in external tools",
        "Insecure code patterns and misconfigured cloud services",
        "Slow or confused responses during real incidents",
        "Compliance gaps on annual security awareness mandates",
      ],
    },
    capabilitiesEyebrow: "Training Programs",
    capabilitiesHeading: "Targeted learning for every role in your business",
    capabilities: [
      {
        title: "Workforce Security Awareness",
        description:
          "Interactive sessions helping staff recognize phishing, social engineering, password hygiene, and safe remote-work habits.",
      },
      {
        title: "Secure Engineering & AppSec Labs",
        description:
          "Hands-on workshops for developers covering OWASP risks, secure authentication, secrets management, and code review.",
      },
      {
        title: "Cloud & DevSecOps Upskilling",
        description:
          "Practical training on least-privilege IAM, container hardening, CI/CD security checks, and cloud posture management.",
      },
      {
        title: "Safe AI Usage Workshops",
        description:
          "Clear guidance for business and technical teams on data privacy, verification, and responsible AI adoption.",
      },
      {
        title: "Incident Tabletop Exercises",
        description:
          "Guided crisis simulations testing how leadership, IT, and communications respond under realistic attack scenarios.",
      },
      {
        title: "Custom Cohort Curricula",
        description:
          "Programs tailored to your industry compliance requirements, internal policies, and technology stack.",
      },
    ],
    coverage: {
      eyebrow: "Audiences We Train",
      heading: "Curriculum tailored by responsibility and technical depth",
      items: [
        {
          area: "All Employees",
          description:
            "Everyday cyber hygiene, phishing detection, MFA habits, and clean incident reporting channels.",
        },
        {
          area: "Software & Cloud Engineers",
          description:
            "Secure coding practices, dependency hygiene, cloud IAM, and defensive architecture patterns.",
        },
        {
          area: "Leadership & Operations",
          description:
            "Incident decision-making, vendor risk awareness, regulatory expectations, and business continuity.",
        },
        {
          area: "Compliance Readiness",
          description:
            "Completion tracking, practical assessments, and documentation aligned with audit standards.",
        },
      ],
    },
    approachEyebrow: "How We Deliver Training",
    approachHeading: "Engaging sessions built for retention, not checkbox fatigue",
    steps: [
      {
        step: "01",
        title: "Assess",
        description:
          "Identify skill gaps, role profiles, compliance requirements, and real threats facing your teams.",
      },
      {
        step: "02",
        title: "Tailor",
        description:
          "Customize scenarios, examples, and labs to match your tools, policies, and business context.",
      },
      {
        step: "03",
        title: "Deliver",
        description:
          "Run live instructor-led workshops, interactive labs, or tabletop drills across your time zones.",
      },
      {
        step: "04",
        title: "Reinforce",
        description:
          "Provide concise reference playbooks, follow-up checks, and measurable readiness insights.",
      },
    ],
    outcomes: [
      "Employees who spot and report suspicious activity faster",
      "Engineering teams shipping more secure code and cloud configurations",
      "Stronger cross-team coordination during simulated security incidents",
      "Audit-ready training records aligned with security frameworks",
    ],
    whyChoose: [
      {
        title: "Practitioner instructors",
        description:
          "Sessions are taught by engineers and security practitioners who solve real incidents in the field.",
      },
      {
        title: "Role-specific relevance",
        description:
          "Developers, executives, and operations staff receive material designed for their actual daily tasks.",
      },
      {
        title: "Practical over theoretical",
        description:
          "Focuses on realistic attack scenarios and actionable habits rather than dry compliance jargon.",
      },
      {
        title: "Flexible delivery",
        description:
          "Available remotely across Australia, India, and global offices - or structured as cohort programs.",
      },
      {
        title: "Measurable progress",
        description:
          "Clear attendance, assessment feedback, and follow-up recommendations for leadership.",
      },
    ],
    cta: {
      eyebrow: "Ready to strengthen your human defense?",
      heading: "Build lasting security awareness across every team",
      description:
        "Talk with REPOX Technology to design a practical security training or tabletop program for your organization.",
    },
  },
  {
    slug: "talent-augmentation",
    title: "Cybersecurity Talent & Expertise",
    homeTitle: "Cybersecurity Talent & Expertise",
    seoTitle:
      "Cybersecurity Talent Augmentation & Dedicated Security Engineers",
    seoDescription:
      "Scale your security and engineering capacity fast with vetted cybersecurity analysts, cloud security engineers, and DevSecOps specialists from REPOX Technology.",
    keywords: [
      "cybersecurity talent augmentation",
      "hire security engineers",
      "DevSecOps specialists",
      "cloud security engineers",
      "SOC analysts",
      "dedicated cybersecurity team",
      "IT security staffing",
      "REPOX Technology",
    ],
    homeDescription:
      "Access skilled security professionals to strengthen your cybersecurity capabilities.",
    description:
      "Vetted cybersecurity engineers, analysts, and DevSecOps specialists who integrate directly into your team.",
    iconName: "Users",
    image: "/services/talent.jpg",
    imagePosition: "object-center",
    imageAlt:
      "Dedicated cybersecurity specialists and engineers collaborating with a client delivery team",
    overviewHeading: "Add proven cybersecurity capability without months of hiring",
    overviewParagraphs: [
      "Recruiting experienced cybersecurity engineers, cloud security architects, and analysts can take months - leaving critical hardening projects, audit prep, and operational monitoring stalled.",
      "REPOX Technology provides vetted cybersecurity and security-minded engineering talent that plugs directly into your Slack, Jira, repositories, and daily standups across your preferred time zones.",
      "Whether you need a single specialist for an urgent hardening push or an embedded multi-role security pod, our professionals arrive ready to contribute from week one.",
    ],
    whyItMatters: {
      eyebrow: "Why Specialized Talent Matters",
      heading: "Security backlogs grow faster than traditional hiring cycles",
      paragraphs: [
        "Open security roles leave vulnerabilities unpatched, cloud environments unreviewed, and internal engineers stretched thin outside their core expertise.",
        "Embedded augmentation closes skill gaps immediately while transferring practical security knowledge to your permanent team.",
      ],
      impactTitle: "Security talent gaps often lead to:",
      impacts: [
        "Delayed cloud launches and blocked enterprise audits",
        "Growing vulnerability and patching backlogs",
        "Burnout across generalist IT and DevOps teams",
        "Slow investigation of alerts and security findings",
        "Costly reliance on unvetted short-term contractors",
      ],
    },
    capabilitiesEyebrow: "Specialists We Provide",
    capabilitiesHeading: "On-demand cybersecurity and engineering roles",
    capabilities: [
      {
        title: "Cloud Security Engineers",
        description:
          "Specialists experienced in hardening AWS, Azure, and GCP accounts, IAM policies, Kubernetes, and infrastructure-as-code.",
      },
      {
        title: "Security Analysts & Operations",
        description:
          "Practitioners skilled in alert triage, vulnerability tracking, log analysis, and incident readiness support.",
      },
      {
        title: "DevSecOps & AppSec Engineers",
        description:
          "Engineers who embed automated SAST/DAST scanning, secret detection, and secure CI/CD gates into delivery pipelines.",
      },
      {
        title: "GRC & Compliance Specialists",
        description:
          "Analysts who manage control evidence, risk registers, policy updates, and audit coordination.",
      },
      {
        title: "Security-First Full-Stack Developers",
        description:
          "Application engineers who build features cleanly while remediating security debt and upgrading dependencies.",
      },
      {
        title: "Flexible Pod & Team Scaling",
        description:
          "Scale individual specialists or cohesive cross-functional pods up or down as priorities shift.",
      },
    ],
    coverage: {
      eyebrow: "Engagement Models",
      heading: "Built to match how your organization operates",
      items: [
        {
          area: "Embedded Specialists",
          description:
            "Individual security engineers or analysts joining your existing team, tools, and sprint cadence.",
        },
        {
          area: "Dedicated Security Pods",
          description:
            "Coordinated engineering and GRC specialists tackling major hardening, migration, or compliance milestones.",
        },
        {
          area: "Time-Zone Alignment",
          description:
            "Delivery overlap tailored for Australia, India, UK, Middle East, and distributed teams.",
        },
        {
          area: "Continuity & Oversight",
          description:
            "Ongoing technical governance and quality check-ins backed by REPOX leadership.",
        },
      ],
    },
    approachEyebrow: "How Onboarding Works",
    approachHeading: "Fast, structured integration into your workflow",
    steps: [
      {
        step: "01",
        title: "Scope",
        description:
          "Align on required security skills, stack experience, overlap hours, and immediate deliverables.",
      },
      {
        step: "02",
        title: "Match",
        description:
          "Review pre-vetted specialists assessed for hands-on technical depth and clear communication.",
      },
      {
        step: "03",
        title: "Integrate",
        description:
          "Onboard smoothly into your repositories, cloud access boundaries, and communication channels.",
      },
      {
        step: "04",
        title: "Scale",
        description:
          "Track progress through regular check-ins and adjust capacity as initiatives evolve.",
      },
    ],
    outcomes: [
      "Faster execution on security backlogs and compliance goals",
      "Immediate access to scarce cloud and DevSecOps skill sets",
      "Seamless collaboration inside your existing tools and standups",
      "Flexible capacity without long-term fixed hiring overhead",
    ],
    whyChoose: [
      {
        title: "Technically vetted talent",
        description:
          "Candidates are screened by practicing engineers and security leads - not keyword recruiters.",
      },
      {
        title: "Security hygiene first",
        description:
          "Our specialists follow strict NDA, least-privilege access, and clean credential practices.",
      },
      {
        title: "Cross-timezone reach",
        description:
          "Strong talent hubs across India paired with seamless alignment for Australia and global clients.",
      },
      {
        title: "Backed by REPOX",
        description:
          "Every placement is supported by our broader consulting and architecture bench if needed.",
      },
      {
        title: "Predictable engagement",
        description:
          "Clear communication, transparent billing, and smooth handovers.",
      },
    ],
    cta: {
      eyebrow: "Need security expertise on your team?",
      heading: "Scale your cybersecurity capability with confidence",
      description:
        "Tell us the roles or skills you need and we will match you with vetted security specialists.",
    },
  },
  {
    slug: "technology-solutions",
    title: "Secure Technology Solutions",
    homeTitle: "Secure Technology Solutions",
    seoTitle:
      "Secure Cloud, Platform Implementation & Systems Integration Solutions",
    seoDescription:
      "Modernize infrastructure, integrate business platforms, and migrate to the cloud with security built in from day one through REPOX Technology.",
    keywords: [
      "secure technology solutions",
      "cloud migration security",
      "secure systems integration",
      "platform modernization",
      "managed technology support",
      "enterprise platform implementation",
      "DevSecOps engineering",
      "REPOX Technology",
    ],
    homeDescription:
      "Implement secure technologies that protect and support your digital operations.",
    description:
      "Implementation, modernization, and ongoing support across your core business platforms - built securely from the ground up.",
    iconName: "Layers",
    image: "/services/technology.jpg",
    imagePosition: "object-[50%_62%]",
    imageAlt:
      "Cloud and infrastructure engineers implementing secure enterprise technology systems",
    overviewHeading: "Modernize and run your core systems with security built in",
    overviewParagraphs: [
      "Growing organizations rely on cloud platforms, internal applications, identity systems, and third-party integrations that have to stay fast, reliable, and secure under real business load.",
      "REPOX Technology designs, implements, and supports core technology solutions with security engineered into every layer - from cloud infrastructure and API integrations to access control and ongoing maintenance.",
      "Whether you are migrating legacy workloads, consolidating fragmented systems, or stabilizing production operations, we deliver maintainable platforms without compromising resilience.",
    ],
    whyItMatters: {
      eyebrow: "Why Secure Implementation Matters",
      heading: "Fast platform rollouts fail when security and reliability lag behind",
      paragraphs: [
        "Rushed cloud migrations and ad-hoc SaaS integrations create fragile dependencies, exposed APIs, and unpredictable downtime.",
        "Building platforms cleanly with automated deployments, strong access boundaries, and observability reduces long-term cost and operational risk.",
      ],
      impactTitle: "Poorly architected systems often cause:",
      impacts: [
        "Misconfigured cloud resources and data exposure",
        "Fragile manual workarounds between disconnected tools",
        "Service outages during upgrades and traffic spikes",
        "High maintenance overhead and mounting technical debt",
        "Shadow integrations bypassing identity governance",
      ],
    },
    capabilitiesEyebrow: "Technology Capabilities",
    capabilitiesHeading: "End-to-end engineering for resilient digital operations",
    capabilities: [
      {
        title: "Secure Cloud Migration",
        description:
          "Move legacy workloads to modern cloud infrastructure with minimal downtime, clean IAM boundaries, and encrypted storage.",
      },
      {
        title: "Platform Implementation",
        description:
          "Deploy and configure core enterprise systems with hardened defaults, documentation, and clean team handover.",
      },
      {
        title: "API & Systems Integration",
        description:
          "Connect ERP, CRM, identity providers, and internal databases reliably using authenticated, monitored APIs.",
      },
      {
        title: "Infrastructure as Code & CI/CD",
        description:
          "Standardize provisioning and deployments with repeatable templates, automated testing, and rollback safety.",
      },
      {
        title: "Application Modernization",
        description:
          "Refactor aging services, upgrade dependencies, and eliminate security and performance bottlenecks.",
      },
      {
        title: "Proactive Support & Reliability",
        description:
          "Keep mission-critical systems healthy with uptime monitoring, patching, backup verification, and responsive support.",
      },
    ],
    coverage: {
      eyebrow: "Systems We Modernize & Support",
      heading: "Clean engineering across cloud, integration, and operations",
      items: [
        {
          area: "Cloud Foundations",
          description:
            "Landing zones, VPC networking, identity federation, secrets management, and cost-aware scaling.",
        },
        {
          area: "Enterprise Integrations",
          description:
            "Reliable data synchronization and webhook pipelines connecting business-critical SaaS and internal apps.",
        },
        {
          area: "Web & Internal Platforms",
          description:
            "Modern, maintainable portals and operational tools engineered for performance and accessibility.",
        },
        {
          area: "Managed Care & Patching",
          description:
            "Scheduled updates, dependency hygiene, monitoring alerts, and structured incident support.",
        },
      ],
    },
    approachEyebrow: "Our Delivery Process",
    approachHeading: "Predictable engineering from architecture to steady operations",
    steps: [
      {
        step: "01",
        title: "Scope",
        description:
          "Map existing systems, integration dependencies, security requirements, and acceptance targets.",
      },
      {
        step: "02",
        title: "Architect",
        description:
          "Design modular infrastructure, identity controls, and deployment automation before writing code.",
      },
      {
        step: "03",
        title: "Implement",
        description:
          "Build, migrate, and test thoroughly in staging environments before switching production traffic.",
      },
      {
        step: "04",
        title: "Support",
        description:
          "Monitor performance, harden updates, and hand over clear runbooks - or continue supporting your team.",
      },
    ],
    outcomes: [
      "More reliable systems with fewer brittle manual workarounds",
      "Clean, authenticated integrations across core business tools",
      "Lower disruption during cloud migrations and platform upgrades",
      "Maintainable architecture backed by documentation and ongoing care",
    ],
    whyChoose: [
      {
        title: "Security-embedded engineering",
        description:
          "Every deployment includes hardened configurations, least-privilege access, and logging.",
      },
      {
        title: "Zero unnecessary complexity",
        description:
          "We choose proven, maintainable architectures your team can operate confidently.",
      },
      {
        title: "End-to-end accountability",
        description:
          "From initial architecture to post-launch stabilization, one team owns delivery quality.",
      },
      {
        title: "Transparent documentation",
        description:
          "Clean code, infrastructure templates, and operational runbooks stay in your hands.",
      },
      {
        title: "Global delivery coverage",
        description:
          "Engineered and supported across Australia, India, and international client time zones.",
      },
    ],
    cta: {
      eyebrow: "Ready to modernize securely?",
      heading: "Build reliable systems your business can scale on",
      description:
        "Speak with REPOX Technology to plan your cloud migration, integration, or platform modernization project.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((service) => service.slug === slug);
}
