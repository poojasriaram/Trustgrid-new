import {
  ShieldAlert,
  KeyRound,
  Lock,
  FileKey2,
  EyeOff,
  Bot,
  Database,
  ClipboardCheck,
  Search,
  FileCode2,
  Compass,
  ShieldCheck,
  Network,
  RefreshCw,
  Landmark,
  HeartPulse,
  Building2,
  Shield,
  Radio,
  Zap,
  Factory,
  Server,
  Cpu,
  Cloud,
  Layers,
  Scale,
  Gauge
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const pqcSeoKeywords: string[] = [
  'Post Quantum Cryptography',
  'Quantum Safe Security',
  'Cryptographic Modernization',
  'Quantum Risk Assessment',
  'Crypto Agility',
  'Quantum Readiness',
  'CBOM',
  'Quantum Safe AI Security',
  'Quantum Safe Networking',
  'Enterprise PQC Services'
]

export interface HeroMetricItem {
  value: string
  label: string
  detail: string
  accent: string
}

export const pqcHeroMetrics: HeroMetricItem[] = [
  {
    value: 'NIST PQC',
    label: 'FIPS 203 / 204 / 205',
    detail: 'ML-KEM, ML-DSA & SLH-DSA aligned',
    accent: 'text-cyan-400'
  },
  {
    value: '100%',
    label: 'Enterprise CBOM',
    detail: 'Apps, infra, certificates & AI',
    accent: 'text-blue-400'
  },
  {
    value: 'L1–L7',
    label: 'Crypto Agility',
    detail: 'Decoupled policy-driven fabrics',
    accent: 'text-indigo-400'
  },
  {
    value: 'HNDL',
    label: 'Threat Immunity',
    detail: 'Long-life data & IP protection',
    accent: 'text-emerald-400'
  },
  {
    value: '6-Phase',
    label: 'Readiness Lifecycle',
    detail: 'Discover through continuous govern',
    accent: 'text-purple-400'
  },
  {
    value: 'Hybrid',
    label: 'Zero-Disruption',
    detail: 'Classical + PQC transition paths',
    accent: 'text-sky-300'
  }
]

export interface ChallengeVector {
  id: string
  number: string
  title: string
  severity: string
  icon: LucideIcon
  summary: string
  enterpriseImpact: string
}

export const challengeVectors: ChallengeVector[] = [
  {
    id: 'hndl-attacks',
    number: '01',
    title: 'Harvest Now, Decrypt Later (HNDL) Attacks',
    severity: 'ACTIVE EXPOSURE',
    icon: ShieldAlert,
    summary:
      'Adversaries are actively intercepting and archiving encrypted enterprise traffic, sovereign records, financial flows, and proprietary intellectual property today with the explicit intent to decrypt them once cryptographically relevant quantum computers (CRQCs) become viable.',
    enterpriseImpact:
      'Any data whose confidentiality shelf-life exceeds the arrival of practical quantum decryption is already exposed—making inaction a present-day breach risk rather than a distant theoretical problem.'
  },
  {
    id: 'legacy-rsa',
    number: '02',
    title: 'Legacy RSA Dependencies',
    severity: 'CRITICAL VULNERABILITY',
    icon: KeyRound,
    summary:
      'RSA-2048 and RSA-4096 remain deeply embedded across core banking rails, hardware security modules (HSMs), authentication gateways, code-signing pipelines, mainframe connectors, and enterprise ERP platforms.',
    enterpriseImpact:
      'Shor’s algorithm collapses the integer factorization hardness assumption underlying RSA, invalidating legacy trust anchors, digital signatures, and long-lived root credentials across the enterprise.'
  },
  {
    id: 'ecc-dependencies',
    number: '03',
    title: 'ECC Dependencies',
    severity: 'CRITICAL VULNERABILITY',
    icon: Lock,
    summary:
      'Elliptic Curve Cryptography (ECDSA, ECDH, Ed25519) underpins modern TLS handshakes, mTLS service meshes, PKI hierarchies, VPN tunnels, payment authorizations, and workload identity planes.',
    enterpriseImpact:
      'Quantum cryptanalysis breaks discrete-logarithm elliptic curve schemes even faster than comparable RSA key lengths, exposing real-time east-west traffic and identity verification infrastructure.'
  },
  {
    id: 'certificate-sprawl',
    number: '04',
    title: 'Certificate Sprawl',
    severity: 'OPERATIONAL FRICTION',
    icon: FileKey2,
    summary:
      'Fortune 500 enterprises routinely operate tens of thousands of machine identities and digital certificates distributed across multi-cloud load balancers, Kubernetes ingress controllers, API gateways, and OT endpoints.',
    enterpriseImpact:
      'Without automated inventory and policy-driven rotation, larger post-quantum keys and hybrid certificate chains create severe outage risk, handshake failures, and compliance blind spots.'
  },
  {
    id: 'shadow-cryptography',
    number: '05',
    title: 'Shadow Cryptography',
    severity: 'UNMAPPED SURFACE',
    icon: EyeOff,
    summary:
      'Hardcoded cipher suites, unmonitored open-source cryptographic libraries, third-party vendor SDKs, and embedded device firmware operate outside centralized KMS and security architecture oversight.',
    enterpriseImpact:
      'Organizations cannot remediate what they cannot see; unmapped shadow implementations routinely derail enterprise modernization programs during regulatory audits and cutover windows.'
  },
  {
    id: 'ai-security-risks',
    number: '06',
    title: 'AI Security Risks',
    severity: 'EMERGING SURFACE',
    icon: Bot,
    summary:
      'Enterprise AI estates—spanning proprietary foundation models, fine-tuned weights, RAG vector stores, GPU cluster interconnects, and autonomous agent fleets—rely on classical cryptography for provenance, identity, and transport confidentiality.',
    enterpriseImpact:
      'Quantum-compromised model signing, forged agent identities, or decrypted training corpora jeopardize the integrity, auditability, and defensible IP of the enterprise AI operating stack.'
  },
  {
    id: 'long-life-sensitive-data',
    number: '07',
    title: 'Long-Life Sensitive Data',
    severity: 'MULTI-DECADE HORIZON',
    icon: Database,
    summary:
      'Clinical genomics, defense telemetry, regulated financial ledgers, energy grid schematics, and R&D blueprints carry 10-to-30+ year confidentiality and statutory retention obligations.',
    enterpriseImpact:
      'Under Mosca’s Inequality (shelf-life + migration duration > time to quantum threat), regulated enterprises have already crossed the threshold where delayed cryptographic modernization guarantees future exposure.'
  }
]

export interface UrgencyPillar {
  label: string
  title: string
  description: string
}

export const urgencyPillars: UrgencyPillar[] = [
  {
    label: 'ARCHITECTURAL LEAD TIME',
    title: 'Enterprise Cryptographic Transitions Take Years, Not Quarters',
    description:
      'Modernizing PKI hierarchies, HSM firmware, core banking and ERP protocols, network fabrics, and supplier ecosystems requires multi-year sequenced engineering. Starting discovery and CBOM creation today prevents crisis-driven, high-risk emergency cutovers later.'
  },
  {
    label: 'REGULATORY & BOARD MANDATES',
    title: 'Global Standards & Sovereign Timelines Are Already Active',
    description:
      'NIST FIPS 203/204/205 finalization, NIST IR 8547 deprecation guidance, NSA CNSA 2.0 mandates, and emerging financial and critical-infrastructure directives increasingly require boards and CISOs to demonstrate documented quantum readiness roadmaps.'
  },
  {
    label: 'CAPITAL EFFICIENCY',
    title: 'Embed Crypto Agility Into Current Refresh Cycles',
    description:
      'Integrating post-quantum requirements into ongoing AI infrastructure builds, cloud migrations, network refreshes, and zero-trust transformations eliminates double-spend and turns compliance into durable architectural resilience.'
  }
]

export interface PqcCapability {
  id: string
  number: string
  category: 'Assessment & Discovery' | 'Strategy & Architecture' | 'AI & Network Protection' | 'Managed Governance'
  badge: string
  title: string
  tagline: string
  icon: LucideIcon
  description: string
  deliverables: string[]
  engineeringOutcome: string
}

export const pqcCapabilities: PqcCapability[] = [
  {
    id: 'quantum-readiness-assessment',
    number: '01',
    category: 'Assessment & Discovery',
    badge: 'EXECUTIVE BASELINE',
    title: 'Quantum Readiness Assessment',
    tagline: 'Board-ready cryptographic risk posture and executive transition blueprint',
    icon: ClipboardCheck,
    description:
      'A structured, engineering-led diagnostic that establishes your enterprise cryptographic baseline, quantifies Harvest Now Decrypt Later exposure across critical business assets, and equips executive leadership with an actionable investment and risk-reduction plan.',
    deliverables: [
      'Current state analysis',
      'Enterprise risk assessment',
      'Cryptographic maturity review',
      'Executive recommendations'
    ],
    engineeringOutcome:
      'Defensible board-level risk quantification and prioritized 12-to-36-month quantum modernization mandate.'
  },
  {
    id: 'cryptographic-discovery-inventory',
    number: '02',
    category: 'Assessment & Discovery',
    badge: 'FULL-STACK VISIBILITY',
    title: 'Cryptographic Discovery & Inventory',
    tagline: 'Automated detection of algorithms, certificates, keys, and hidden crypto dependencies',
    icon: Search,
    description:
      'Deep passive and active discovery across production networks, hybrid cloud workloads, source repositories, HSMs, and enterprise middleware to eliminate cryptographic blind spots and expose shadow cryptography.',
    deliverables: [
      'Algorithm discovery',
      'Certificate inventory',
      'Key management review',
      'Crypto dependency mapping'
    ],
    engineeringOutcome:
      'Complete operational visibility into every vulnerable RSA, ECC, legacy cipher, and certificate dependency across the estate.'
  },
  {
    id: 'cryptographic-bill-of-materials',
    number: '03',
    category: 'Assessment & Discovery',
    badge: 'CBOM ENGINEERING',
    title: 'Cryptographic Bill of Materials (CBOM)',
    tagline: 'Machine-readable, continuously updated cryptographic telemetry across apps, infra, and AI',
    icon: FileCode2,
    description:
      'Construction and operationalization of an enterprise-grade, standards-aligned Cryptographic Bill of Materials (CycloneDX CBOM) spanning applications, core infrastructure, and AI pipelines to power automated governance and audit evidence.',
    deliverables: [
      'Enterprise CBOM creation',
      'Application discovery',
      'Infrastructure discovery',
      'AI system discovery'
    ],
    engineeringOutcome:
      'Single source of truth for cryptographic asset lineage, automated drift tracking, and regulatory audit readiness.'
  },
  {
    id: 'post-quantum-migration-strategy',
    number: '04',
    category: 'Strategy & Architecture',
    badge: 'TRANSITION ARCHITECTURE',
    title: 'Post-Quantum Migration Strategy',
    tagline: 'Risk-ranked modernization sequencing and hybrid classical-to-PQC architecture',
    icon: Compass,
    description:
      'Engineering a phased, zero-disruption transition architecture from classical RSA/ECC to NIST-standardized post-quantum algorithms (ML-KEM, ML-DSA, SLH-DSA), sequenced by data shelf-life, regulatory exposure, and operational criticality.',
    deliverables: [
      'Migration planning',
      'Prioritization model',
      'Risk reduction roadmap',
      'Transition architecture'
    ],
    engineeringOutcome:
      'Disciplined, risk-adjusted execution plan eliminating unscheduled downtime and aligning PQC upgrades with hardware/software lifecycles.'
  },
  {
    id: 'quantum-safe-ai-security',
    number: '05',
    category: 'AI & Network Protection',
    badge: 'AI SECURITY EXTENSION',
    title: 'Quantum-Safe AI Security',
    tagline: 'Post-quantum protection for autonomous agent fleets, model weights, and AI trust planes',
    icon: Bot,
    description:
      'Purpose-engineered cryptographic hardening for enterprise AI ecosystems—securing inter-agent protocols, model artifact provenance, training pipeline integrity, confidential compute enclaves, and non-human agent identities against quantum compromise.',
    deliverables: [
      'Secure AI agent communications',
      'AI model integrity',
      'Trust frameworks',
      'Agent identity protections'
    ],
    engineeringOutcome:
      'Tamper-proof AI intellectual property, verifiable cryptographic decision provenance, and quantum-resilient multi-agent orchestration.'
  },
  {
    id: 'quantum-safe-network-security',
    number: '06',
    category: 'AI & Network Protection',
    badge: 'L1–L7 CRYPTO AGILITY',
    title: 'Quantum-Safe Network Security',
    tagline: 'High-throughput quantum-resilient transport, hybrid TLS/IPsec, and policy-driven agility',
    icon: Network,
    description:
      'Deploying quantum-safe cryptographic protections across enterprise WANs, data center interconnects, GPU AI fabrics, and cloud perimeters—engineering line-rate data protection and modular crypto agility without throttling workload performance.',
    deliverables: [
      'Secure communications',
      'Quantum-safe networking',
      'Data protection',
      'Crypto agility'
    ],
    engineeringOutcome:
      'HNDL-immune network fabrics and dynamic cipher-suite agility engineered for minimal latency overhead.'
  },
  {
    id: 'managed-quantum-readiness-program',
    number: '07',
    category: 'Managed Governance',
    badge: 'CONTINUOUS ASSURANCE',
    title: 'Managed Quantum Readiness Program',
    tagline: 'Ongoing cryptographic posture monitoring, compliance tracking, and roadmap execution',
    icon: RefreshCw,
    description:
      'A standing enterprise governance and engineering program that continuously refreshes your CBOM, tracks evolving NIST/CNSA/regulatory standards, prevents cryptographic regression in CI/CD pipelines, and keeps executive stakeholders audit-ready.',
    deliverables: [
      'Continuous assessment',
      'Compliance monitoring',
      'Governance',
      'Roadmap updates'
    ],
    engineeringOutcome:
      'Sustained quantum resilience with continuous executive reporting, zero cryptographic regression, and automated compliance readiness.'
  }
]

export interface IndustryApplication {
  id: string
  name: string
  tag: string
  icon: LucideIcon
  challenges: string
  quantumRisk: string
  businessOutcome: string
  priorityControls: string[]
}

export const industryApplications: IndustryApplication[] = [
  {
    id: 'banking',
    name: 'Banking',
    tag: 'FINANCIAL SERVICES',
    icon: Landmark,
    challenges:
      'Decades-old payment clearing rails, distributed HSM fleets, SWIFT/ISO messaging dependencies, high-volume TLS gateways, and strict multi-jurisdictional financial oversight (DORA, PCI-DSS, FFIEC).',
    quantumRisk:
      'Harvested interbank transactions, customer financial histories, and long-lived digital signatures face future decryption or forgery—threatening settlement integrity, regulatory standing, and institutional trust.',
    businessOutcome:
      'Continuous CBOM visibility across core banking platforms, phased hybrid PQC adoption without payment latency penalties, and proactive regulatory preparedness for global financial mandates.',
    priorityControls: ['Payment Rail Hybrid PQC', 'HSM & PKI Modernization', 'DORA / Regulatory Audit Evidence']
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    tag: 'CLINICAL & LIFE SCIENCES',
    icon: HeartPulse,
    challenges:
      'Fragmented EHR environments, connected medical devices with 10–15 year field lifecycles, clinical research collaborations, and immutable patient privacy mandates (HIPAA, GDPR, FDA).',
    quantumRisk:
      'Genomic profiles, lifelong electronic health records, and proprietary pharmaceutical R&D cannot be re-issued once compromised—making HNDL interception an irreversible patient safety and IP liability.',
    businessOutcome:
      'Long-horizon confidentiality for sensitive patient and genomic datasets, quantum-safe clinical AI workflows, and governed cryptographic modernization across medical device ecosystems.',
    priorityControls: ['Genomic & EHR HNDL Defense', 'Clinical AI Model Integrity', 'Medical Device Crypto Inventory']
  },
  {
    id: 'government',
    name: 'Government',
    tag: 'PUBLIC SECTOR & SOVEREIGN',
    icon: Building2,
    challenges:
      'Sprawling inter-agency legacy systems, national digital identity registries, citizen tax and judicial archives, and strict compliance mandates tied to national cryptographic transition timelines.',
    quantumRisk:
      'Classified diplomatic, civic, and citizen records intercepted today remain sensitive for decades; compromised national PKI roots would undermine public digital services and sovereign trust.',
    businessOutcome:
      'Sovereign, standards-aligned CBOM governance, accelerated compliance with national PQC transition directives, and resilient digital identity protection across public-sector infrastructure.',
    priorityControls: ['Sovereign PKI Modernization', 'FIPS 203/204/205 Alignment', 'Inter-Agency Quantum-Safe Mesh']
  },
  {
    id: 'defense',
    name: 'Defense',
    tag: 'NATIONAL SECURITY & AEROSPACE',
    icon: Shield,
    challenges:
      'Air-gapped command-and-control networks, tactical edge platforms, multi-decade weapons and avionics software lifecycles, and complex defense industrial base (DIB) supply chains.',
    quantumRisk:
      'Nation-state adversaries actively harvest encrypted tactical telemetry, satellite downlinks, and defense R&D—creating severe strategic exposure well before CRQCs reach general availability.',
    businessOutcome:
      'CNSA 2.0-aligned cryptographic modernization, quantum-safe tactical networking and firmware signing, and hardened AI decision systems operating across classified and contested environments.',
    priorityControls: ['CNSA 2.0 Compliance Roadmap', 'Quantum-Safe Code & Firmware Signing', 'Tactical AI Agent Security']
  },
  {
    id: 'telecommunications',
    name: 'Telecommunications',
    tag: 'CARRIER & 5G / NTN',
    icon: Radio,
    challenges:
      'Massive distributed 5G core and RAN topologies, subsea cable landing stations, satellite non-terrestrial networks (NTN), SIM/eSIM identity provisioning, and carrier-grade throughput SLAs.',
    quantumRisk:
      'Wholesale interception of encrypted backbone traffic, subscriber authentication keys, and lawful-intercept interfaces exposes national communications infrastructure to retroactive surveillance and spoofing.',
    businessOutcome:
      'Quantum-safe optical and core transport security, crypto-agile subscriber identity management, and differentiated quantum-resilient enterprise connectivity offerings.',
    priorityControls: ['Quantum-Safe Backbone & DCI', '5G Core & Subscriber Identity PQC', 'Crypto-Agile Roaming Fabrics']
  },
  {
    id: 'energy',
    name: 'Energy',
    tag: 'UTILITIES & GRID OPS',
    icon: Zap,
    challenges:
      'Geographically dispersed substations, legacy SCADA/ICS controllers, long-lived grid telemetry networks, and stringent operational continuity standards (NERC CIP, NIS2).',
    quantumRisk:
      'Compromised cryptographic authentication on grid control links or harvested operational blueprints enable unauthorized command injection and multi-decade vulnerability of national power assets.',
    businessOutcome:
      'Non-disruptive cryptographic visibility across IT/OT boundaries, quantum-resilient substation communications, and verifiable regulatory compliance without interrupting grid operations.',
    priorityControls: ['OT/SCADA Crypto Discovery', 'Quantum-Safe Substation Links', 'NERC CIP Readiness Governance']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    tag: 'INDUSTRIAL & OT/IT',
    icon: Factory,
    challenges:
      'High-value proprietary CAD/process IP, autonomous factory robotics, embedded PLC/IIoT hardware with constrained compute, and globally integrated supplier networks.',
    quantumRisk:
      'Harvested manufacturing designs, semiconductor recipes, and forged OT firmware updates threaten long-term competitive advantage, plant safety, and global supply chain continuity.',
    businessOutcome:
      'Protected industrial intellectual property, quantum-safe firmware and digital twin integrity, and prioritized OT/IT cryptographic modernization synchronized with plant maintenance windows.',
    priorityControls: ['IP & Digital Twin Protection', 'OT Firmware Signing (ML-DSA)', 'Supplier Crypto Dependency Map']
  },
  {
    id: 'critical-infrastructure',
    name: 'Critical Infrastructure',
    tag: 'TRANSPORT, WATER & NATIONAL ASSETS',
    icon: Server,
    challenges:
      'Interconnected physical-digital control planes across aviation, ports, rail, water systems, and logistics hubs with zero tolerance for unplanned operational outages.',
    quantumRisk:
      'Quantum-enabled decryption of safety telemetry or spoofing of authenticated control commands poses severe public safety, economic continuity, and national resilience risks.',
    businessOutcome:
      'Risk-prioritized cryptographic resilience across safety-critical assets, crypto-agile telemetry protection, and continuous governance aligned with national critical-infrastructure mandates.',
    priorityControls: ['Safety-Critical Asset Prioritization', 'Zero-Outage Hybrid Transition', 'Continuous Compliance Telemetry']
  },
  {
    id: 'ai-factories',
    name: 'AI Factories',
    tag: 'GPU CLUSTERS & AGENTIC ESTATES',
    icon: Cpu,
    challenges:
      'High-density multi-thousand-GPU clusters, lossless 400G/800G RoCEv2 and InfiniBand interconnects, proprietary model weights, multi-tenant inference APIs, and autonomous agent fleets.',
    quantumRisk:
      'Intercepted model weights, forged agent-to-agent authorizations, and compromised training corpora undermine billions in AI R&D investment and break trust in autonomous enterprise operations.',
    businessOutcome:
      'Quantum-safe AI model provenance, cryptographically attested agent identities, and HNDL-resistant AI network fabrics engineered without sacrificing inference latency or GPU throughput.',
    priorityControls: ['PQC Model Weight Signing', 'Quantum-Safe Agent IAM', 'High-Throughput PQC AI Fabrics']
  },
  {
    id: 'cloud-providers',
    name: 'Cloud Providers',
    tag: 'HYPERSCALE & SOVEREIGN CLOUD',
    icon: Cloud,
    challenges:
      'Multi-tenant KMS and HSM infrastructures, planetary-scale certificate authorities, inter-region optical backbones, and heterogeneous customer workloads demanding seamless backwards compatibility.',
    quantumRisk:
      'Any weakness in multi-tenant key hierarchies, root CAs, or inter-datacenter encryption creates systemic exposure across thousands of downstream enterprise and sovereign tenants.',
    businessOutcome:
      'Crypto-agile cloud KMS and PKI services, hybrid post-quantum TLS and inter-region encryption at scale, and verifiable quantum-readiness assurance for enterprise and regulated cloud customers.',
    priorityControls: ['Crypto-Agile Cloud KMS/HSM', 'Hybrid TLS 1.3 at Edge Scale', 'Multi-Tenant CBOM Telemetry']
  }
]

export interface ReadinessPhase {
  phase: string
  number: string
  title: string
  shortSummary: string
  enterpriseDescription: string
  keyActivities: string[]
  primaryOutputs: string[]
}

export const readinessFrameworkPhases: ReadinessPhase[] = [
  {
    phase: 'Phase 1',
    number: '01',
    title: 'Discover',
    shortSummary: 'Establish complete cryptographic visibility across applications, infrastructure, networks, and AI systems.',
    enterpriseDescription:
      'Deploy automated discovery instrumentation across enterprise networks, cloud estates, codebases, certificate authorities, HSMs, and AI platforms to uncover every classical algorithm, key lifecycle, certificate store, and shadow cryptographic dependency.',
    keyActivities: [
      'Passive and active network protocol and TLS/SSH cipher inspection',
      'Application source, library, container, and AI pipeline scanning',
      'Enterprise certificate, PKI, and KMS/HSM inventory consolidation'
    ],
    primaryOutputs: ['Enterprise Cryptographic Inventory', 'Initial CycloneDX CBOM', 'Shadow Crypto Register']
  },
  {
    phase: 'Phase 2',
    number: '02',
    title: 'Assess',
    shortSummary: 'Quantify quantum exposure, HNDL risk, cryptographic maturity, and regulatory alignment gaps.',
    enterpriseDescription:
      'Evaluate discovered cryptographic assets against data confidentiality shelf-life, Harvest Now Decrypt Later threat exposure, NIST/CNSA/regulatory compliance deadlines, and operational crypto-agility readiness to produce an executive risk baseline.',
    keyActivities: [
      'Data shelf-life vs. migration window (Mosca risk) modeling',
      'Cryptographic maturity benchmarking across business units and vendors',
      'Regulatory and compliance gap assessment (NIST, CNSA 2.0, DORA, HIPAA)'
    ],
    primaryOutputs: ['Quantum Risk Assessment Report', 'Cryptographic Maturity Scorecard', 'Board Executive Briefing']
  },
  {
    phase: 'Phase 3',
    number: '03',
    title: 'Prioritize',
    shortSummary: 'Sequence cryptographic modernization by business criticality, threat horizon, and capital efficiency.',
    enterpriseDescription:
      'Apply a disciplined risk-and-value prioritization model to rank crowns-jewel datasets, AI model assets, identity roots, and external perimeters—aligning post-quantum remediation waves with existing technology refresh budgets.',
    keyActivities: [
      'Tier-1 critical asset and long-life data risk stratification',
      'Dependency-aware wave sequencing across apps, networks, and suppliers',
      'Transition architecture selection (hybrid classical + PQC vs. pure PQC)'
    ],
    primaryOutputs: ['Prioritized PQC Migration Roadmap', 'Risk-Reduction Sequencing Model', 'Target Transition Architecture']
  },
  {
    phase: 'Phase 4',
    number: '04',
    title: 'Modernize',
    shortSummary: 'Engineer crypto agility, upgrade PKI/KMS foundations, and prepare applications and AI stacks for PQC.',
    enterpriseDescription:
      'Decouple cryptographic implementations from rigid application code, modernize PKI and key management infrastructure, validate NIST PQC algorithms (ML-KEM, ML-DSA, SLH-DSA) in staging labs, and benchmark performance across high-throughput workloads.',
    keyActivities: [
      'Crypto-agility abstraction layer and centralized policy orchestration',
      'HSM, PKI, and certificate automation lifecycle modernization',
      'Latency, packet-size, and throughput benchmarking for PQC hybrid suites'
    ],
    primaryOutputs: ['Crypto-Agile Reference Stack', 'Validated Hybrid PQC Lab Blueprints', 'AI & App Hardening Specs']
  },
  {
    phase: 'Phase 5',
    number: '05',
    title: 'Deploy',
    shortSummary: 'Execute phased, zero-disruption production cutover across networks, infrastructure, and AI systems.',
    enterpriseDescription:
      'Roll out hybrid and post-quantum cryptography across enterprise edge gateways, data center fabrics, cloud workloads, AI model signing pipelines, and autonomous agent identity planes using controlled canary gates and rollback safeguards.',
    keyActivities: [
      'Phased production deployment of hybrid PQC TLS, IPsec, and MACsec',
      'Quantum-safe model provenance signing and agent identity rollout',
      'Live telemetry verification ensuring zero application or SLA regression'
    ],
    primaryOutputs: ['Production Quantum-Safe Services', 'Updated Live CBOM Baseline', 'Operational Runbooks & Cutover Proof']
  },
  {
    phase: 'Phase 6',
    number: '06',
    title: 'Govern',
    shortSummary: 'Institutionalize continuous cryptographic assurance, compliance monitoring, and executive oversight.',
    enterpriseDescription:
      'Embed automated CBOM validation into CI/CD pipelines and procurement standards, maintain continuous compliance reporting against evolving global cryptographic standards, and refresh the enterprise quantum roadmap as algorithms and threats evolve.',
    keyActivities: [
      'Continuous CBOM drift detection and CI/CD cryptographic policy gates',
      'Ongoing regulatory compliance tracking and board-level risk dashboards',
      'Periodic standards updates, vendor governance, and managed program reviews'
    ],
    primaryOutputs: ['Continuous Compliance Evidence', 'Cryptographic Governance Charter', 'Quarterly Executive Roadmap Updates']
  }
]

export interface BusinessOutcome {
  id: string
  number: string
  title: string
  metricTag: string
  icon: LucideIcon
  description: string
  measurableImpact: string
}

export const businessOutcomes: BusinessOutcome[] = [
  {
    id: 'enhanced-cryptographic-visibility',
    number: '01',
    title: 'Enhanced cryptographic visibility',
    metricTag: '100% ASSET LINEAGE',
    icon: Search,
    description:
      'Eliminate cryptographic blind spots across applications, cloud estates, physical networks, certificates, HSMs, and AI systems through a unified, machine-readable Enterprise CBOM.',
    measurableImpact: 'Complete inventory of vulnerable RSA/ECC implementations and shadow cryptography across production environments.'
  },
  {
    id: 'reduced-future-security-exposure',
    number: '02',
    title: 'Reduced future security exposure',
    metricTag: 'HNDL RISK MITIGATION',
    icon: ShieldCheck,
    description:
      'Neutralize Harvest Now Decrypt Later threats against long-life intellectual property, regulated records, sovereign telemetry, and proprietary enterprise AI assets before quantum decryption matures.',
    measurableImpact: 'Prioritized protection of Tier-1 high-shelf-life datasets and critical authentication boundaries.'
  },
  {
    id: 'improved-crypto-agility',
    number: '03',
    title: 'Improved crypto agility',
    metricTag: 'POLICY-DRIVEN AGILITY',
    icon: Layers,
    description:
      'Replace hardcoded cryptographic dependencies with modular, policy-orchestrated architectures capable of adopting new NIST standards or rotating compromised ciphers rapidly without code rewrites.',
    measurableImpact: 'Dramatically shortened cryptographic rotation cycles and zero-disruption upgrade readiness for future standards.'
  },
  {
    id: 'regulatory-preparedness',
    number: '04',
    title: 'Regulatory preparedness',
    metricTag: 'AUDIT-READY GOVERNANCE',
    icon: Scale,
    description:
      'Demonstrate verifiable, documented readiness for NIST PQC transition schedules, NSA CNSA 2.0 mandates, financial operational resilience frameworks (DORA), and sovereign cybersecurity directives.',
    measurableImpact: 'Continuous, board-defensible compliance evidence and automated policy enforcement across regulated operations.'
  },
  {
    id: 'stronger-ai-security-posture',
    number: '05',
    title: 'Stronger AI security posture',
    metricTag: 'QUANTUM-SAFE AI',
    icon: Bot,
    description:
      'Protect model weights, training pipelines, RAG memory fabrics, and autonomous agent identities with quantum-resilient cryptography integrated directly into enterprise AI security controls.',
    measurableImpact: 'End-to-end cryptographic provenance and tamper-resistant identity assurance across enterprise AI fleets.'
  },
  {
    id: 'faster-modernization-planning',
    number: '06',
    title: 'Faster modernization planning',
    metricTag: 'ACCELERATED EXECUTION',
    icon: Gauge,
    description:
      'Compress months of manual cryptographic auditing and fragmented vendor coordination into a sequenced, risk-prioritized engineering roadmap aligned with existing infrastructure refresh cycles.',
    measurableImpact: 'Clear multi-year capital allocation plan reducing redundant spend and accelerating executive decision velocity.'
  }
]

export interface PracticeAlignment {
  id: string
  practiceName: string
  roleBadge: string
  icon: LucideIcon
  href: string
  alignmentSummary: string
  integratedCapabilities: string[]
}

export const practiceAlignments: PracticeAlignment[] = [
  {
    id: 'ai-cybersecurity',
    practiceName: 'AI Cybersecurity',
    roleBadge: 'SECURITY EXTENSION',
    icon: Lock,
    href: '/solutions/ai-networking-cybersecurity',
    alignmentSummary:
      'Extends TRUSTGRID.AI’s AI Cybersecurity capabilities with deep cryptographic engineering—unifying automated CBOM discovery, NIST PQC migration, zero-trust identity planes, and 24/7 AI SOC telemetry.',
    integratedCapabilities: [
      'Cross-layer correlation between cryptographic drift and AI SOC threat hunting',
      'Zero-trust workload and autonomous agent identity hardening',
      'End-to-end model weight signing and runtime guardrail enforcement'
    ]
  },
  {
    id: 'trusted-ai-engineering',
    practiceName: 'Trusted AI Engineering',
    roleBadge: 'VERIFIABLE TRUST',
    icon: ShieldCheck,
    href: '/solutions/trusted-ai-transformation',
    alignmentSummary:
      'Embeds quantum-safe provenance and cryptographic auditability into TRUSTGRID.AI’s Trusted AI frameworks—ensuring immutable decision logs, explainable governance, and multi-decade regulatory defensibility.',
    integratedCapabilities: [
      'Post-quantum cryptographic hashing for immutable AI decision audit trails',
      'Alignment across NIST AI RMF, ISO/IEC 42001, EU AI Act, and NIST PQC standards',
      'Board-ready governance integrating AI trust with cryptographic assurance'
    ]
  },
  {
    id: 'ai-infrastructure-engineering',
    practiceName: 'AI Infrastructure Engineering',
    roleBadge: 'SILICON TO CLOUD',
    icon: Cpu,
    href: '/solutions/ai-infra-engineering',
    alignmentSummary:
      'Integrates post-quantum key management, hardware roots of trust, confidential compute enclaves, and crypto-agile KMS directly into enterprise AI Factories and sovereign data center architectures.',
    integratedCapabilities: [
      'Hardware-accelerated PQC offload preventing GPU and inference throttling',
      'Quantum-ready KMS, HSM, and confidential compute integration in AI Factories',
      'Cryptographic modernization built directly into infrastructure refresh lifecycles'
    ]
  },
  {
    id: 'ai-networking-engineering',
    practiceName: 'AI Networking Engineering',
    roleBadge: 'LOSSLESS & QUANTUM-SAFE',
    icon: Network,
    href: '/solutions/ai-networking-cybersecurity',
    alignmentSummary:
      'Combines lossless 400G/800G AI fabrics, optical interconnects, and enterprise WAN engineering with L1–L7 post-quantum encryption and crypto-agile transport protocols.',
    integratedCapabilities: [
      'Hybrid PQC TLS 1.3, IPsec, and line-rate MACsec across WAN and DCI links',
      'Quantum-resilient protection for distributed GPU cluster and satellite/edge fabrics',
      'Latency-tuned protocol engineering preserving deterministic network SLAs'
    ]
  }
]

export const singlePartnerPillars: string[] = [
  'AI Security',
  'Cybersecurity',
  'Infrastructure Modernization',
  'Crypto Agility',
  'Quantum-Safe Transformation'
]
