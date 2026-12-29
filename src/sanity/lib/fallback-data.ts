export interface SiteSettingsData {
  companyName: string;
  tagline: string;
  contactEmail: string;
  contactPhoneIndia: string;
  contactPhoneSaudi: string;
  whatsappNumber: string;
  addressIndia: string;
  addressSaudi: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
  };
  metaDescription: string;
  logoUrl?: string;
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  backgroundImageUrl: string;
}

export interface AboutData {
  sectionLabel: string;
  heading: string;
  overview: string;
  vision: string;
  mission: string;
  values: { title: string; description: string }[];
  imageUrl: string;
  establishedYear: number;
}

export interface ServiceData {
  _id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl: string;
  capabilities: string[];
  methodology?: { step: string; title: string; description: string }[];
  order: number;
  /** Core offering – given top billing on the home page and menus. */
  isCore?: boolean;
}

export interface ProjectData {
  _id: string;
  title: string;
  slug: string;
  client: string;
  location: string;
  category: string;
  year: string;
  status: "Completed" | "In Progress" | "Ongoing Contract";
  description: string;
  imageUrl: string;
  renderingUrl?: string;
  galleryUrls?: string[];
  scope: string[];
  technicalDetails?: { label: string; value: string }[];
  isFeatured?: boolean;
}

export interface ManagementData {
  _id: string;
  name: string;
  designation: string;
  credentials?: string;
  bio: string;
  photoUrl: string;
}

export interface InfrastructureData {
  _id: string;
  title: string;
  category: string;
  location: string;
  capacity?: string;
  description: string;
  imageUrl: string;
  specs: string[];
}

export interface CertificationData {
  _id: string;
  name: string;
  scope: string;
  issuingBody: string;
  certificateNumber?: string;
  badgeUrl: string;
  code: string;
}

export interface CareerData {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  deadline?: string;
}

export interface ClientData {
  _id: string;
  name: string;
  industry: string;
  logoUrl: string;
  website?: string;
}

export const fallbackSiteSettings: SiteSettingsData = {
  companyName: "Paanayil Heavy Engineering Projects Private Limited (PHEPPL)",
  tagline: "Engineering Excellence. Building The Future.",
  contactEmail: "info@paanayil.com",
  contactPhoneIndia: "+91 93459 06979",
  contactPhoneSaudi: "+966 11 234 5678",
  whatsappNumber: "+919345906979",
  addressIndia: "430/1 Sellpampayalam Road, Near Kaniyur Toll Gate, Kaniyur Post, Karumathampatti, Coimbatore - 641659, Tamil Nadu, India",
  addressSaudi: "Riyadh Villas Contracting Est., King Fahd Road, Al Olaya District, Riyadh, Kingdom of Saudi Arabia",
  socialLinks: {
    linkedin: "https://www.linkedin.com/company/pheppl",
    twitter: "https://twitter.com/pheppl",
    instagram: "https://instagram.com/pheppl_engineering",
  },
  metaDescription: "Paanayil Heavy Engineering Projects Private Limited (PHEPPL) is a premier engineering, heavy structural steel fabrication, EPC, and infrastructure construction company established in 2018 in Coimbatore, India, and sister concern of Riyadh Villas Contracting Est., Saudi Arabia.",
  logoUrl: "/images/about/paanayil-heavy.webp",
};

export const fallbackHero: HeroData = {
  eyebrow: "PAANAYIL HEAVY ENGINEERING PROJECTS PRIVATE LIMITED",
  headline: "ENGINEERING EXCELLENCE. BUILDING THE FUTURE.",
  description: "Structural Steel Fabrication | Pre-Engineered Buildings | Space Frames | Industrial Engineering",
  primaryCtaText: "EXPLORE OUR PROJECTS",
  primaryCtaLink: "/projects",
  secondaryCtaText: "CONTACT US",
  secondaryCtaLink: "/contact",
  backgroundImageUrl: "/images/hero/hero-bg.webp",
};

export const fallbackAbout: AboutData = {
  sectionLabel: "WHO WE ARE",
  heading: "Engineering Expertise. Trusted Execution.",
  overview: "Paanayil Heavy Engineering Projects Private Limited (PHEPPL) is an established engineering and construction company established in 2018 in Coimbatore, India. Operating as a proud sister concern of Riyadh Villas Contracting Est., Riyadh, Saudi Arabia, PHEPPL delivers advanced heavy structural steel fabrication, turnkey industrial plant construction, and high-precision infrastructure solutions.\n\nWith accredited ISO 9001:2015, ISO 14001:2015 and ISO 45001:2015 certifications and registration with the MSME Development Board of India, our engineering practices combine uncompromising metallurgical quality, stringent international safety standards, and decades of collective technical mastery.",
  vision: "To be recognized as a world-class heavy engineering and construction enterprise renowned for exceptional structural reliability, technological innovation, and sustainable engineering stewardship across global projects.",
  mission: "To deliver complex turnkey industrial infrastructure safely, on time, and to exacting international specifications through modern fabrication technologies, rigorous QA/QC compliance, and dedicated engineering leadership.",
  establishedYear: 2018,
  imageUrl: "/images/projects/bhel-space-frame-cover.webp",
  values: [
    {
      title: "Engineering Precision",
      description: "Sub-millimeter fabrication tolerances and structural adherence to international codes (AISC, ASME, AWS, and IS).",
    },
    {
      title: "HSE Zero-Incident Culture",
      description: "Unconditional commitment to occupational health, environmental stewardship, and proactive hazard prevention.",
    },
    {
      title: "Turnkey Accountability",
      description: "End-to-end execution certainty spanning structural design, shop fabrication, surface coating, logistics, and site erection.",
    },
    {
      title: "Client Trust & Integrity",
      description: "Transparent milestones, open communication, and long-term partnerships with leading public and private energy corporations.",
    },
  ],
};

export const fallbackServices: ServiceData[] = [
  {
    _id: "srv-1",
    title: "Heavy Structural Steel Fabrication",
    slug: "heavy-structural-steel-fabrication",
    category: "Structural Steel & Fabrication",
    shortDescription: "Specialized fabrication of heavy steel framing, industrial pipe racks, high-span trusses, and commercial high-rise structural skeletons.",
    fullDescription: "PHEPPL provides turnkey structural steel engineering from raw plate profiling to automated submerged arc welding, blast cleaning, protective coating, and heavy site crane erection. Our Coimbatore fabrication yard is equipped with heavy overhead gantry cranes, high-capacity bevel cutting machines, and hydraulic plate benders to handle single structural assemblies up to 60 metric tons with sub-millimeter precision.",
    imageUrl: "/images/services/service_steel_works_metal_1778184492685.webp",
    capabilities: [
      "Heavy industrial portal frames and high-clearance mill buildings",
      "Process plant pipe racks, cable tray galleries, and equipment skids",
      "Long-span stadium and hangar trusses with box and tubular sections",
      "Full ultrasonic, magnetic particle (MPI), and radiographic weld testing",
      "Certified automated painting, galvanizing, and fireproofing systems",
    ],
    methodology: [
      { step: "01", title: "Engineering & 3D Tekla Modeling", description: "Generation of NC files, fabrication spool sheets, and clash-detection models." },
      { step: "02", title: "Automated Cutting & Fit-Up", description: "CNC multi-torch plate cutting, beveling, and certified welder assembly fit-up." },
      { step: "03", title: "SAW Welding & NDT Inspection", description: "Submerged arc welding executed by AWS/ASME certified master welders." },
      { step: "04", title: "Surface Prep & Site Erection", description: "SA 2.5 grit blasting, multi-coat epoxy systems, and safe tandem crane lifting." },
    ],
    order: 1,
    isCore: true,
  },
  {
    _id: "srv-peb",
    title: "Pre-Engineered Buildings (PEB)",
    slug: "pre-engineered-buildings-peb",
    category: "Structural Steel & Fabrication",
    shortDescription: "Warehouses, factories, industrial sheds and manufacturing facilities.",
    fullDescription: "PHEPPL delivers pre-engineered steel buildings for warehouses, factories, industrial sheds and manufacturing facilities, with fabrication and heavy-crane site erection handled by one accountable team. Recent PEB work includes the 80 MT Milkymist PEB facility and the PHEF factory shed.",
    imageUrl: "/images/projects/4.webp",
    capabilities: [
      "Warehouses and logistics facilities",
      "Factories and manufacturing facilities",
      "Industrial sheds and workshop buildings",
      "Fabrication and crane-supported erection under one contract",
    ],
    methodology: [
      { step: "01", title: "Requirement & Design", description: "Understanding span, loading, clear height and layout needs." },
      { step: "02", title: "Fabrication", description: "Controlled in-yard fabrication of primary and secondary members." },
      { step: "03", title: "Supply & Logistics", description: "Coordinated dispatch of structure and sheeting to site." },
      { step: "04", title: "Erection & Handover", description: "Safe crane-supported erection, alignment checks and handover." },
    ],
    order: 2,
    isCore: true,
  },
  {
    _id: "srv-space-frame",
    title: "Space Frame Structures",
    slug: "space-frame-structures",
    category: "Structural Steel & Fabrication",
    shortDescription: "Large-span structures for commercial and industrial applications.",
    fullDescription: "Space frames give large column-free spans for commercial and industrial applications. PHEPPL engineered, fabricated and erected a 1,488 MT space frame (137 m × 128 m × 38 m) for the Coal Handling Unit of the 2 × 668 MW Supercritical Thermal Power Plant at Udankudi, Tamil Nadu, for BHEL.",
    imageUrl: "/images/projects/bhel-space-frame-cover.webp",
    capabilities: [
      "Large-span roofing for commercial and industrial buildings",
      "Coal handling and covered storage structures",
      "Engineering, fabrication and heavy-crane erection",
    ],
    methodology: [
      { step: "01", title: "Geometry & Analysis", description: "Defining the span geometry and structural analysis of the frame." },
      { step: "02", title: "Node & Member Fabrication", description: "Precision fabrication of members and connection nodes." },
      { step: "03", title: "Assembly & Lifting", description: "Assembly and controlled heavy-crane lifting into position." },
      { step: "04", title: "Final Alignment", description: "Alignment, bolting and inspection before handover." },
    ],
    order: 3,
    isCore: true,
  },
  {
    _id: "srv-structural-erection",
    title: "Structural Engineering & Erection",
    slug: "structural-engineering-erection",
    category: "Structural Steel & Fabrication",
    shortDescription: "Engineering, detailing, fabrication and site execution.",
    fullDescription: "An integrated structural steel service covering engineering, detailing, fabrication and site execution, so clients deal with one team from drawings to erected structure. Projects include more than 1,000 MT of conveyor and heavy industrial structural steel for contractor URC.",
    imageUrl: "/images/services/service_building_projects_1778184550187.webp",
    capabilities: [
      "Structural engineering and connection design",
      "Detailing and shop drawings",
      "Fabrication in our in-house factory",
      "Heavy-crane site erection and execution",
    ],
    methodology: [
      { step: "01", title: "Engineering", description: "Structural design and connection engineering." },
      { step: "02", title: "Detailing", description: "Shop drawings and erection plans." },
      { step: "03", title: "Fabrication", description: "Controlled fabrication with quality checks." },
      { step: "04", title: "Site Execution", description: "Planned lifting, erection and alignment on site." },
    ],
    order: 4,
    isCore: true,
  },
  {
    _id: "srv-2",
    title: "Industrial Plant Construction & Process Piping",
    slug: "industrial-plant-construction-piping",
    category: "Industrial Plant & Piping",
    shortDescription: "Complete EPC plant construction, utility piping spools, tankage, and high-pressure process line installations.",
    fullDescription: "From chemical processing facilities and power generation plants to heavy manufacturing complexes, PHEPPL executes integrated mechanical plant construction. We specialize in alloy steel, stainless steel, and carbon steel process piping spools fabricated in clean-room yard conditions and erected with 100% radiographic weld integrity.",
    imageUrl: "/images/services/civil.webp",
    capabilities: [
      "High-pressure steam, condensate, and hydrocarbon process piping",
      "API 650 & API 620 storage tanks and pressure vessel integration",
      "Rotary equipment positioning, precision optical alignment, and grouting",
      "Plant civil foundations, heavy equipment basemats, and trenches",
      "Hydrotesting, chemical flushing, and pre-commissioning assistance",
    ],
    methodology: [
      { step: "01", title: "Isometrics & Spool Mapping", description: "Field verification, material grade traceability, and isometric spool generation." },
      { step: "02", title: "Clean Fabrication & TIG/MIG Welding", description: "Purged TIG welding for root passes followed by automated filler runs." },
      { step: "03", title: "Pressure Testing", description: "Hydrostatic testing up to 1.5x design pressure witnessed by third-party inspectors." },
      { step: "04", title: "Erection & Golden Joint Verification", description: "Rigging into live plant battery limits with hot work permits and strict safety." },
    ],
    order: 5,
  },
  {
    _id: "srv-3",
    title: "Infrastructure & Heavy Civil Engineering",
    slug: "infrastructure-heavy-civil-engineering",
    category: "Civil & Infrastructure",
    shortDescription: "Reinforced concrete foundations, industrial substations, arterial bridges, flyovers, and mass earthwork development.",
    fullDescription: "PHEPPL delivers robust civil engineering infrastructure tailored for harsh operational environments. Working in tandem with Riyadh Villas Contracting Est. (RVCC), our team commands extensive experience in heavy subterranean foundations, structural concrete works, power transmission corridor civil foundations, and arterial urban transit structures.",
    imageUrl: "/images/services/infrastructure.webp",
    capabilities: [
      "Heavy industrial machine foundations with dynamic vibration damping",
      "Electrical substation civil works, switchyard towers, and transformer bays",
      "Precast and cast-in-situ concrete bridge girders and retaining systems",
      "Mass soil stabilization, precision grading, and deep trenching",
      "Stormwater drainage networks, culverts, and industrial containment sumps",
    ],
    methodology: [
      { step: "01", title: "Geotechnical & Topographic Survey", description: "High-precision total station mapping and soil bearing capacity validation." },
      { step: "02", title: "Excavation & Shoring", description: "Automated earthmoving fleet and certified trench protection systems." },
      { step: "03", title: "Reinforcement & High-Strength Pour", description: "Epoxy-coated rebar cages with self-compacting high-grade concrete mixes." },
      { step: "04", title: "Curing & QA/QC Load Verification", description: "Monitored temperature-controlled hydration and cube compressive tests." },
    ],
    order: 6,
  },
  {
    _id: "srv-4",
    title: "Turnkey EPC Project Execution",
    slug: "turnkey-epc-project-execution",
    category: "Turnkey EPC Solutions",
    shortDescription: "Single-source accountability covering Engineering, Procurement, and Construction from concept to handover.",
    fullDescription: "PHEPPL's Turnkey EPC (Engineering, Procurement, Construction) division assumes total project responsibility. Clients benefit from a unified contract interface, guaranteed delivery schedules, optimized procurement economies of scale, and seamless coordination between civil, structural, mechanical, and electrical disciplines.",
    imageUrl: "/images/services/service_building_projects_1778184550187.webp",
    capabilities: [
      "Front-End Engineering Design (FEED) review and value engineering",
      "Global procurement of certified raw materials, machinery, and fittings",
      "Dedicated Primavera P6 critical-path scheduling and cost tracking",
      "Integrated HSE management across multi-discipline sub-contractors",
      "Permit facilitation, authority approvals, and statutory clearance",
    ],
    methodology: [
      { step: "01", title: "Concept & Milestone Formulation", description: "Scope alignment, work breakdown structure, and regulatory pathway setup." },
      { step: "02", title: "Procurement & Quality Audits", description: "Mill certificate verification, vendor expediting, and factory acceptance tests." },
      { step: "03", title: "Concurrent Construction", description: "Parallel off-site fabrication and on-site civil works for fast-track delivery." },
      { step: "04", title: "Commissioning & Handover", description: "Punch list closure, as-built documentation, and operator training." },
    ],
    order: 7,
  },
  {
    _id: "srv-5",
    title: "Equipment Erection & Heavy Machinery Positioning",
    slug: "equipment-erection-heavy-machinery",
    category: "Equipment Erection & Commissioning",
    shortDescription: "Tandem crane lifting, heavy transformer positioning, reactor vessel rigging, and precision shaft alignment.",
    fullDescription: "Handling mega-scale industrial equipment requires specialized rigging engineering. PHEPPL provides heavy lifting studies, 3D lift simulations, engineered jacking systems, and hydraulic skidding equipment to safely position oversized autoclaves, turbines, boilers, and transformers within tight industrial facilities.",
    imageUrl: "/images/services/service_hero_architecture_1778183618044.webp",
    capabilities: [
      "Engineered heavy lift plans with ground pressure calculations",
      "Transformer positioning, core insertion, and oil handling support",
      "Rotary kiln, ball mill, and cement plant machinery installation",
      "Precision laser shaft alignment and baseplate non-shrink grouting",
      "Load testing of overhead cranes, monorails, and davits",
    ],
    order: 8,
  },
  {
    _id: "srv-6",
    title: "Industrial Plant Maintenance & Turnaround Shutdowns",
    slug: "industrial-plant-maintenance-shutdowns",
    category: "Industrial Maintenance & Shutdowns",
    shortDescription: "Rapid-response planned shutdown maintenance, structural retrofitting, corrosion rehabilitation, and emergency repairs.",
    fullDescription: "Plant downtime costs thousands of dollars per hour. PHEPPL deploys specialized round-the-clock shutdown crews to inspect, repair, re-tube, and structurally reinforce process facilities during planned turnarounds. Our rapid mobilization ensures that critical industrial assets are safely restored to peak operational readiness ahead of schedule.",
    imageUrl: "/images/services/service_land_development_1778184589851.webp",
    capabilities: [
      "Round-the-clock 24/7 shutdown execution with shift-based supervisors",
      "Structural column reinforcement, bracing replacement, and jacket repair",
      "High-pressure piping spool replacements and valve overhaul support",
      "Corrosion mapping, blast refurbishment, and specialized coating",
      "Thermal insulation re-cladding and refractory maintenance",
    ],
    order: 9,
  },
];

export const fallbackProjects: ProjectData[] = [
  {
    _id: "prj-1",
    title: "Coal Handling Unit Space Frame – 2 × 668 MW Thermal Power Plant",
    slug: "bhel-coal-handling-space-frame-udankudi",
    client: "Bharat Heavy Electricals Limited (BHEL)",
    location: "Udankudi, Tamil Nadu, India",
    category: "Heavy Structural Steel & Space Frames",
    year: "—",
    status: "Completed",
    description:
      "Engineering, procurement, fabrication and erection of a 1,488 MT space frame structure (137 m × 128 m × 38 m) for the Coal Handling Unit of a 2 × 668 MW Supercritical Thermal Power Plant at Udankudi, Tamil Nadu.",
    imageUrl: "/images/projects/bhel-space-frame-cover.webp",
    galleryUrls: [
      "/images/projects/bhel-space-frame-cover.webp",
      "/images/portfolio/bhel-space-frame-1.webp",
      "/images/portfolio/bhel-space-frame-2.webp",
      "/images/portfolio/bhel-space-frame-3.webp",
    ],
    scope: [
      "Engineering, fabrication and erection of the space frame structure",
      "Pre-Engineered Building (PEB) erection and heavy structural steel works",
      "Heavy crane lifting and precision on-site structural installation",
      "Execution compliant with strict quality and safety standards",
    ],
    technicalDetails: [
      { label: "Total Steel Weight", value: "1,488 MT" },
      { label: "Structure Size", value: "137 m × 128 m × 38 m" },
      { label: "Plant", value: "2 × 668 MW Supercritical Thermal Power Plant" },
    ],
    isFeatured: true,
  },
  {
    _id: "prj-6",
    title: "Dhyan Mandir, Art of Living International Centre (67.5 m Span)",
    slug: "art-of-living-civil-structural-steel-works",
    client: "Sri Sri Ravi Shankar Art of Living (SSRPL)",
    location: "Bangalore, Karnataka, India",
    category: "Civil & Building Works",
    year: "—",
    status: "Completed",
    description:
      "Dhyan Mandir at the Art of Living International Centre, Bangalore: heavy civil foundation, formwork, dense structural steel reinforcement and 67.5 m span structural steel works for the SSRPL project, from deep-excavation reinforcement cages and structural columns to controlled site safety and accurate bar placement.",
    imageUrl: "/images/portfolio/dhyan-mandir-art-of-living.webp",
    galleryUrls: [
      "/images/portfolio/dhyan-mandir-art-of-living.webp",
      "/images/portfolio/art-of-living-3.webp",
      "/images/portfolio/art-of-living-2.webp",
      "/images/portfolio/art-of-living-4.webp",
    ],
    renderingUrl: "/images/portfolio/dhyan-mandir-rendering.webp",
    scope: [
      "Heavy civil foundation and formwork",
      "Dense structural steel reinforcement and column cages",
      "67.5 m span structural steel works",
    ],
    technicalDetails: [{ label: "Structural Span", value: "67.5 m" }],
    isFeatured: true,
  },
  {
    _id: "prj-8",
    title: "Civil & Structural Building Works",
    slug: "civil-structural-building-works",
    client: "Details on request",
    location: "India",
    category: "Civil & Building Works",
    year: "—",
    status: "Completed",
    description:
      "Multi-storey civil building construction, structural framing, exterior finishing and outdoor landscaping, combining structural durability, clean architectural detailing and coordinated site execution.",
    imageUrl: "/images/services/civil.webp",
    galleryUrls: [
      "/images/portfolio/civil-building-1.webp",
      "/images/portfolio/civil-building-2.webp",
    ],
    scope: [
      "Multi-storey civil construction and structural framing",
      "Exterior finishing",
      "Outdoor landscaping",
    ],
    isFeatured: true,
  },
  {
    _id: "prj-2",
    title: "URC – Conveyor & Structural Steel Works",
    slug: "urc-conveyor-structural-steel-works",
    client: "URC (Contractor)",
    location: "India",
    category: "Heavy Structural Steel & Space Frames",
    year: "—",
    status: "Completed",
    description:
      "Fabrication, surface protection and on-site structural steel erection exceeding 1,000 MT for conveyor systems, transfer towers and heavy industrial structures, delivered with strict quality and site safety standards.",
    imageUrl: "/images/services/infrastructure.webp",
    galleryUrls: [
      "/images/portfolio/urc-conveyor-1.webp",
      "/images/portfolio/urc-conveyor-2.webp",
      "/images/portfolio/urc-conveyor-3.webp",
      "/images/portfolio/urc-conveyor-4.webp",
    ],
    scope: [
      "Structural steel fabrication for conveyor systems and transfer towers",
      "Surface protection",
      "On-site structural steel erection",
    ],
    technicalDetails: [
      { label: "Structural Steel", value: "Above 1,000 MT" },
      { label: "Contractor", value: "URC" },
    ],
    isFeatured: true,
  },
  {
    _id: "prj-3",
    title: "MMD (Milkymist) – PEB Fabrication & Erection",
    slug: "milkymist-peb-structural-steel-works",
    client: "MMD (Milkymist)",
    location: "India",
    category: "Pre-Engineered Buildings (PEB)",
    year: "—",
    status: "Completed",
    description:
      "Complete fabrication and on-site structural erection of 80 MT of mild steel for the Milkymist Pre-Engineered Building facility, executed by the Paanayil engineering and site operations team under strict safety protocols.",
    imageUrl: "/images/projects/4.webp",
    galleryUrls: [
      "/images/portfolio/milkymist-peb-2.webp",
      "/images/portfolio/milkymist-peb-1.webp",
      "/images/portfolio/milkymist-peb-3.webp",
      "/images/portfolio/milkymist-peb-4.webp",
    ],
    scope: [
      "Mild steel fabrication for the PEB facility",
      "On-site structural erection, alignment and rapid installation",
      "Execution under strict safety protocols",
    ],
    technicalDetails: [{ label: "Mild Steel (MS)", value: "80 MT" }],
    isFeatured: true,
  },
  {
    _id: "prj-4",
    title: "PHEF Factory – PEB Shed & Structural Steel Framework",
    slug: "phef-factory-peb-shed-erection",
    client: "PHEF Factory",
    location: "Coimbatore, Tamil Nadu, India",
    category: "Pre-Engineered Buildings (PEB)",
    year: "—",
    status: "Completed",
    description:
      "Heavy structural erection and Pre-Engineered Building (PEB) shed construction for the PHEF factory facility, using heavy lifting cranes and engineered steel frames for precise alignment and efficient on-site execution.",
    imageUrl: "/images/projects/11.webp",
    galleryUrls: [
      "/images/portfolio/phef-peb-1.webp",
      "/images/portfolio/phef-peb-2.webp",
      "/images/portfolio/phef-peb-3.webp",
      "/images/portfolio/phef-peb-4.webp",
    ],
    scope: [
      "Structural steel framework and factory shed erection",
      "PEB shed construction",
      "Heavy crane lifting and precision alignment",
    ],
    technicalDetails: [{ label: "Scope", value: "PEB shed & structural steel erection" }],
    isFeatured: true,
  },
  {
    _id: "prj-5",
    title: "MMD (Milkymist) – Stainless Steel Works",
    slug: "milkymist-stainless-steel-works",
    client: "MMD (Milkymist)",
    location: "India",
    category: "Heavy Structural Steel & Space Frames",
    year: "—",
    status: "Completed",
    description:
      "Precision fabrication and on-site installation of 5 MT of stainless steel components and structural cladding for the Milkymist facility, delivering durable, hygienic and high-precision works to industrial standards.",
    imageUrl: "/images/services/service_cladding_works_1778184406035.webp",
    galleryUrls: [
      "/images/portfolio/milkymist-ss-1.webp",
      "/images/portfolio/milkymist-ss-2.webp",
      "/images/portfolio/milkymist-ss-3.webp",
    ],
    scope: [
      "Workshop preparation and stainless steel fabrication",
      "On-site installation and finishing",
      "Structural cladding",
    ],
    technicalDetails: [{ label: "Stainless Steel (SS)", value: "5 MT" }],
    isFeatured: false,
  },
  {
    _id: "prj-7",
    title: "Agali Dodda Manay – Structural Metal Fencing (8 Acres)",
    slug: "agali-structural-metal-fencing",
    client: "Agali Dodda Manay – Integrated Natural Farm Project",
    location: "India",
    category: "Heavy Structural Steel & Space Frames",
    year: "—",
    status: "Completed",
    description:
      "Complete fabrication, surface protection and on-site installation of 26 MT of structural metal fencing and perimeter works across an 8-acre site, ensuring reliable perimeter security and structural stability.",
    imageUrl: "/images/projects/7.webp",
    galleryUrls: [
      "/images/portfolio/agali-fencing-1.webp",
      "/images/portfolio/agali-fencing-2.webp",
      "/images/portfolio/agali-fencing-3.webp",
    ],
    scope: [
      "Fabrication of structural metal fencing",
      "Surface protection",
      "On-site installation across an 8-acre perimeter",
    ],
    technicalDetails: [
      { label: "Structural Metal Fencing", value: "26 MT" },
      { label: "Site Area", value: "8 acres" },
    ],
    isFeatured: false,
  },
  {
    _id: "prj-9",
    title: "KACST Outdoor Transformation Project",
    slug: "kacst-outdoor-transformation-project",
    client: "King Abdulaziz City for Science & Technology (KACST)",
    location: "King Abdul Rd, Al Raed, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "A diverse set of projects enhancing the outdoor environment of KACST, including meticulous landscaping and hardscaping that beautifies the surroundings while ensuring functionality and accessibility.",
    imageUrl: "/images/portfolio/ksa-kacst.webp",
    galleryUrls: ["/images/portfolio/ksa-kacst.webp"],
    scope: ["Landscaping","Hardscaping","Water feature and lighting works"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-10",
    title: "Embassy of Switzerland",
    slug: "embassy-of-switzerland-riyadh",
    client: "Embassy of Switzerland",
    location: "Diplomatic Quarter, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Landscape and external works at the Embassy of Switzerland in the Riyadh Diplomatic Quarter.",
    imageUrl: "/images/portfolio/ksa-embassy-switzerland.webp",
    galleryUrls: ["/images/portfolio/ksa-embassy-switzerland.webp"],
    scope: ["Ambassador residency garden","Chancery entrance","Pool surrounds"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-11",
    title: "Al-Faisaliah Spa & Resort",
    slug: "al-faisaliah-spa-resort",
    client: "Al Rawabi Regional for Hotels & Resorts",
    location: "Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Artificial lakes, scenic waterfalls, integrated landscaping and hardscaping, and site lighting that elevate the natural aesthetics and guest experience of the resort.",
    imageUrl: "/images/portfolio/ksa-al-faisaliah.webp",
    galleryUrls: ["/images/portfolio/ksa-al-faisaliah.webp"],
    scope: ["Water features: artificial lakes and scenic waterfalls","Landscaping & hardscaping: integrated softscape and hardscape works","Site lighting for safe, clear night-time movement and accessibility"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-12",
    title: "Al Urubah Park",
    slug: "al-urubah-park-riyadh",
    client: "Details on request",
    location: "Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Pre-engineered steel kiosk buildings together with boulevard, visitor centre and RO plant MEP and water-feature works at Al Urubah Park.",
    imageUrl: "/images/portfolio/ksa-al-urubah-park.webp",
    galleryUrls: ["/images/portfolio/ksa-al-urubah-park.webp"],
    scope: ["Kiosk buildings (8 Nos.) – pre-engineered steel structures","2.5 km boulevard building – MEP works","Boulevard & visitor centre – water features (civil, MEP & finishing)","RO plant – MEP works"],
    technicalDetails: [{"label":"Kiosk Buildings (PEB)","value":"8 Nos."},{"label":"Boulevard Building","value":"2.5 km"},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-13",
    title: "King Abdullah Road Phase 3",
    slug: "king-abdullah-road-phase-3",
    client: "Royal Commission for Riyadh City (RCRC)",
    location: "King Abdullah Road Phase 3, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Fabrication, supply and installation of hardscape, softscape and durable Glass Reinforced Plastic (GRP) cladding to enhance the aesthetics and infrastructure of the eastern section of King Abdullah Road.",
    imageUrl: "/images/portfolio/ksa-king-abdullah-road.webp",
    galleryUrls: ["/images/portfolio/ksa-king-abdullah-road.webp"],
    scope: ["Hardscape & softscape elements","GRP cladding – fabrication, supply and installation"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-14",
    title: "King Abdulaziz Park",
    slug: "king-abdulaziz-park-riyadh",
    client: "Details on request",
    location: "Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Pavilions, culverts and buildings delivered for King Abdulaziz Park, including pre-engineered steel kiosks and pavilions.",
    imageUrl: "/images/portfolio/ksa-king-abdulaziz-park.webp",
    galleryUrls: ["/images/portfolio/ksa-king-abdulaziz-park.webp"],
    scope: ["Kiosks & pavilions – PEB structures","Primary culverts – 4 Nos. (60 m length)","Secondary culverts – 400 Nos.","Technical buildings – 26 Nos.","Retail buildings – 4 Nos."],
    technicalDetails: [{"label":"Primary Culverts","value":"4 Nos. (60 m length)"},{"label":"Secondary Culverts","value":"400 Nos."},{"label":"Technical Buildings","value":"26 Nos."},{"label":"Retail Buildings","value":"4 Nos."},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-15",
    title: "MBC Studio Office & Workshop Building",
    slug: "mbc-studio-office-workshop-building",
    client: "MBC Group",
    location: "Al Narjis, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Media production campus with sound stages, offices and workshops, delivered as EPC with external and infrastructure works, renovation and studio fit-out.",
    imageUrl: "/images/portfolio/ksa-mbc-studio.webp",
    galleryUrls: ["/images/portfolio/ksa-mbc-studio.webp"],
    scope: ["EPC of the MBC office building","MBC external and infrastructure works","Post-production building renovation","Studio joinery, interior design, fit-out and furniture"],
    technicalDetails: [{"label":"EPC – Office Building","value":"27,056.18 m²"},{"label":"External & Infrastructure Works","value":"59,345.68 m²"},{"label":"Post-Production Building Renovation","value":"3,016.88 m²"},{"label":"Studio Joinery, ID, Fit-out & Furniture","value":"600 m²"},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-16",
    title: "Civil, Architectural & MEP Excellence – Diplomatic Quarter",
    slug: "civil-architectural-mep-excellence-dq",
    client: "Details on request",
    location: "Diplomatic Quarter, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Civil contracting, GRP cladding, MEP works and bespoke interiors, compliant with Diplomatic Quarter architectural guidelines.",
    imageUrl: "/images/portfolio/ksa-dq-civil-mep.webp",
    galleryUrls: ["/images/portfolio/ksa-dq-civil-mep.webp"],
    scope: ["Precision GRP geometric facade cladding","Complete civil & MEP infrastructure","High-end acoustic & interior treatments","Compliance with DQ architectural guidelines"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-17",
    title: "LuLu Hypermarket – Diplomatic Quarter",
    slug: "lulu-hypermarket-diplomatic-quarter",
    client: "LuLu Group International",
    location: "Diplomatic Quarter, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Civil, structural and MEP construction works for a 20,000 m² commercial facility with premium GRP facade cladding.",
    imageUrl: "/images/portfolio/ksa-lulu-dq.webp",
    galleryUrls: ["/images/portfolio/ksa-lulu-dq.webp"],
    scope: ["Civil & structural works – 20,000 m² commercial facility with premium GRP facade cladding","Integrated MEP & fire protection systems","High-end interior retail finishes & fit-out","External hardscape & public realm infrastructure"],
    technicalDetails: [{"label":"Commercial Facility","value":"20,000 m²"},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-18",
    title: "Orient Compound Renovation",
    slug: "orient-compound-renovation",
    client: "Solana Living",
    location: "King Abdullah Road, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Building renovation and landscape beautification of the Orient Compound.",
    imageUrl: "/images/portfolio/ksa-orient-compound.webp",
    galleryUrls: ["/images/portfolio/ksa-orient-compound.webp"],
    scope: ["Renovation of all compound buildings and structural refitment","Upgrades to interior & exterior architectural elements","Extensive landscape beautification & outdoor enhancements","Creation of functional and aesthetically pleasing outdoor spaces"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-19",
    title: "Eastern Village",
    slug: "eastern-village-riyadh",
    client: "Solana Living",
    location: "Al Yarmuk, Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "Villa conversion, landscaping and structural works.",
    imageUrl: "/images/portfolio/ksa-eastern-village.webp",
    galleryUrls: ["/images/portfolio/ksa-eastern-village.webp"],
    scope: ["Villa-to-apartment conversion – re-engineering villas into modern studio & 1 BHK units","Space optimization – functional, space-efficient interior redesign","Contemporary landscaping – smart outdoor lighting, pool decks & green spaces","Civil & structural excellence – high-grade structural modifications to modern standards"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-20",
    title: "Marriott – STC Square",
    slug: "marriott-stc-square",
    client: "Marriott International",
    location: "Riyadh, Saudi Arabia",
    category: "Group Experience – KSA",
    year: "—",
    status: "Completed",
    description: "RVCC delivered comprehensive general contracting and specialized MEP works for this Marriott facility, covering electrical, HVAC, plumbing and fire protection systems.",
    imageUrl: "/images/portfolio/ksa-marriott-stc.webp",
    galleryUrls: ["/images/portfolio/ksa-marriott-stc.webp"],
    scope: ["Turnkey MEP works","Structural infrastructure","Electrical, HVAC, plumbing and fire protection systems"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-21",
    title: "Al-Hair Lakes Park – Entrance Gate",
    slug: "al-hair-lakes-park-entrance-gate",
    client: "Details on request",
    location: "Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Design and installation of a landmark architectural entrance gate for Al-Hair Lakes Park.",
    imageUrl: "/images/portfolio/ksa-al-hair-gate.webp",
    galleryUrls: ["/images/portfolio/ksa-al-hair-gate.webp"],
    scope: ["Design and installation of the entrance gate","Feature design with 22 land-triangle towers"],
    technicalDetails: [{"label":"Land-Triangle Towers","value":"22"},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-22",
    title: "Tower Canopy – Sports Boulevard",
    slug: "tower-canopy-sports-boulevard",
    client: "Details on request",
    location: "Riyadh, Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Fabrication and installation of tower canopy structures as part of the iconic Sports Boulevard project in Riyadh.",
    imageUrl: "/images/portfolio/ksa-tower-canopy.webp",
    galleryUrls: ["/images/portfolio/ksa-tower-canopy.webp"],
    scope: ["Fabrication of tower canopy structures","Installation on site"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-23",
    title: "Decorated Steel – Arches Bows",
    slug: "decorated-steel-arches-bows-riyadh",
    client: "Details on request",
    location: "Anas Bin Malik Intersection, Abu Bakr Al Siddiqui Road Phase II, Riyadh, Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Vibrant yellow and orange steel arches symbolising movement and growth, adding a modern aesthetic landmark to Riyadh's urban landscape.",
    imageUrl: "/images/portfolio/ksa-arches-bows.webp",
    galleryUrls: ["/images/portfolio/ksa-arches-bows.webp"],
    scope: ["Anas Bin Malik Intersection development, Abu Bakr Al Siddiqui Road Phase II","Decorative steel arches fabrication and installation"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-24",
    title: "Loop Shade Structure – King Salman Park",
    slug: "loop-shade-structure-king-salman-park",
    client: "Details on request",
    location: "King Salman Park, Riyadh, Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Design, fabrication and installation of a 10 × 10 m loop shade structure engineered with high-strength steel and metal frameworks, built for long-lasting durability and high weather resistance.",
    imageUrl: "/images/portfolio/ksa-loop-shade.webp",
    galleryUrls: ["/images/portfolio/ksa-loop-shade.webp"],
    scope: ["Design, fabrication and installation","High-strength steel and metal frameworks"],
    technicalDetails: [{"label":"Shade Structure Size","value":"10 m × 10 m"},{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-25",
    title: "Steel Ribs – King Abdullah Road / Abu Bakr Road Intersection",
    slug: "steel-ribs-king-abdullah-road-abu-bakr-road",
    client: "Details on request",
    location: "King Abdullah Road – Abu Bakr Road Intersection, Riyadh, Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Fabrication and installation of precision-engineered steel ribs that contribute to defining the project's modern architectural character.",
    imageUrl: "/images/portfolio/ksa-steel-ribs.webp",
    galleryUrls: ["/images/portfolio/ksa-steel-ribs.webp"],
    scope: ["Fabrication of precision-engineered steel ribs","Installation on site"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
  {
    _id: "prj-26",
    title: "Linear Shade – Sports Boulevard",
    slug: "linear-shade-sports-boulevard",
    client: "Details on request",
    location: "Riyadh, Saudi Arabia",
    category: "Architectural & Steel Works – KSA",
    year: "—",
    status: "Completed",
    description: "Supply and installation of linear shade structures as part of the iconic Sports Boulevard project in Riyadh.",
    imageUrl: "/images/portfolio/ksa-linear-shade.webp",
    galleryUrls: ["/images/portfolio/ksa-linear-shade.webp"],
    scope: ["Supply of linear shade structures","Installation on site"],
    technicalDetails: [{"label":"Executed By","value":"Riyadh Villas Contracting Co. (RVCC) – group company"}],
    isFeatured: false,
  },
];

export const fallbackClients: ClientData[] = [
  {
    _id: "cl-1",
    name: "Saudi Aramco",
    industry: "Energy & Petrochemicals",
    logoUrl: "/images/clients/5.webp",
    website: "https://www.aramco.com",
  },
  {
    _id: "cl-2",
    name: "Saudi Electricity Company (SECO)",
    industry: "Power Generation & Grid Transmission",
    logoUrl: "/images/clients/12.webp",
    website: "https://www.se.com.sa",
  },
  {
    _id: "cl-3",
    name: "GCC Interconnection Authority (GCCIA)",
    industry: "Regional Power Infrastructure",
    logoUrl: "/images/clients/1.webp",
    website: "https://www.gccia.com.sa",
  },
  {
    _id: "cl-4",
    name: "Royal Commission / ADA",
    industry: "Urban & Capital Development",
    logoUrl: "/images/clients/14.webp",
    website: "https://www.rcrc.gov.sa",
  },
  {
    _id: "cl-5",
    name: "LuLu Group International",
    industry: "Retail Logistics & FMCG Infrastructure",
    logoUrl: "/images/clients/15.webp",
    website: "https://www.lulugroupinternational.com",
  },
  {
    _id: "cl-6",
    name: "Halliburton",
    industry: "Energy & Infrastructure",
    logoUrl: "/images/clients/2.webp",
    website: "https://www.halliburton.com",
  },
];

export const fallbackCertifications: CertificationData[] = [
  {
    _id: "cert-1",
    name: "ISO 9001:2015",
    scope: "Quality Management System for Heavy Engineering, Steel Fabrication & EPC Execution",
    issuingBody: "TÜV NORD / JAS-ANZ",
    code: "QMS-CERT-9001",
    badgeUrl: "/images/certificates/tuv.webp",
  },
  {
    _id: "cert-2",
    name: "ISO 14001:2015",
    scope: "Environmental Management System for Manufacturing Yards & Site Construction",
    issuingBody: "JAS-ANZ Certified",
    code: "EMS-CERT-14001",
    badgeUrl: "/images/certificates/jas-anz-14001.webp",
  },
  {
    _id: "cert-3",
    name: "ISO 45001:2015",
    scope: "Occupational Health & Safety Management System with Zero-Harm Protocols",
    issuingBody: "JAS-ANZ / OHSAS Compliant",
    code: "OHSMS-CERT-45001",
    badgeUrl: "/images/certificates/jas-anz-18001.webp",
  },
  {
    _id: "cert-4",
    name: "IAF Accreditation",
    scope: "International Accreditation Forum Multilateral Recognition Arrangement",
    issuingBody: "IAF Global Member",
    code: "IAF-MLA-MEMBER",
    badgeUrl: "/images/certificates/iaf.webp",
  },
  {
    _id: "cert-5",
    name: "MSME Development Board",
    scope: "Registered with Ministry of Micro, Small and Medium Enterprises, Govt. of India",
    issuingBody: "Government of India",
    code: "UDYAM-TN-03-MSME",
    badgeUrl: "/images/certificates/msme.svg",
  },
];

export const fallbackManagement: ManagementData[] = [
  {
    _id: "mgmt-1",
    name: "Dr. Sooraj N K",
    designation: "Founder & Chairman / Chief Executive Officer",
    credentials: "Ph.D., International Business & Heavy Infrastructure Leadership",
    bio: "Dr. Sooraj N K has steered the founding and strategic expansion of Paanayil Heavy Engineering Projects Private Limited (PHEPPL) and Riyadh Villas Contracting Est. (RVCC). With over two decades of distinguished leadership spanning India and the Arabian Gulf, he has directed prestigious industrial, civil infrastructure, and energy contracts for world-class clients including Saudi Aramco, SECO, and Royal Commissions. His guiding ethos focuses on uncompromising engineering integrity, worker safety, and client transparency.",
    photoUrl: "/images/team/ceo.webp",
  },
  {
    _id: "mgmt-2",
    name: "Sreejith NK",
    designation: "Managing Director – PHEF",
    credentials: "Industrial Operations & Strategic Corporate Leadership",
    bio: "Sreejith NK steers corporate operations, business strategy, and executive administration for Paanayil Heavy Engineering Facilities (PHEF) and PHEPPL. Working in close synergy with the executive leadership across India and Saudi Arabia, he directs strategic resource allocation, yard modernization, joint-venture partnerships, and critical-path EPC execution milestones.",
    photoUrl: "/images/team/sreejith-nk.webp",
  },
  {
    _id: "mgmt-3",
    name: "Ragesh NK",
    designation: "Deputy Managing Director - PHEF",
    credentials: "Business Administration & Management",
    bio: "Excellency in business administration and management, our Deputy Managing Director is guiding the core team together and identifying the business theme for the modernization of the company to meet the needs of global trends and upcoming future demands, bringing our business to a leadership position in the market.",
    photoUrl: "/images/team/ragesh-nk.webp",
  },
];

export const fallbackInfrastructure: InfrastructureData[] = [
  {
    _id: "infra-1",
    title: "Kaniyur Heavy Fabrication Works",
    category: "Fabrication Yard",
    location: "Kaniyur, Karumathampatti, Coimbatore, Tamil Nadu",
    capacity: "18,000 MT Annual Fabrication Capacity",
    description: "Covering over 120,000 sq.ft of covered heavy fabrication bays with 12-meter hook heights, equipped with heavy electric overhead traveling (EOT) gantry cranes and dedicated multi-torch CNC profile cutting machines.",
    imageUrl: "/images/services/service_steel_works_metal_1778184492685.webp",
    specs: [
      "Twin 50-Ton and four 20-Ton EOT Gantry Cranes",
      "CNC 4-torch oxy-fuel and high-definition plasma cutting beds (up to 100mm plate)",
      "Hydraulic 3-roll plate bending rolls (up to 45mm plate thickness)",
      "Automated H-beam and box-column assembly & submerged arc welding lines",
    ],
  },
  {
    _id: "infra-2",
    title: "Automated Surface Treatment & Coating Facility",
    category: "Surface Treatment & Blasting",
    location: "Kaniyur Works Yard, Coimbatore",
    capacity: "2,500 m² Daily Surface Treatment Throughput",
    description: "Enclosed environmental-controlled grit blasting chambers and temperature-monitored paint booths capable of delivering SA 2.5 and SA 3.0 surface cleanliness alongside multi-coat epoxy, polyurethane, and intumescent fireproofing finishes.",
    imageUrl: "/images/services/civil.webp",
    specs: [
      "Automated steel shot & copper slag blasting recovery systems",
      "Dehumidified enclosed climate-controlled painting halls",
      "Elcometer digital DFT dry film thickness and adhesion pull-off testing",
      "Specialized hydrocarbon intumescent fireproofing application equipment",
    ],
  },
  {
    _id: "infra-3",
    title: "Mobile Crane Fleet & Engineered Heavy Rigging",
    category: "Cranes & Heavy Lifting",
    location: "India & Saudi Arabia Equipment Depots",
    capacity: "Tandem Lifting Capacity up to 350 Metric Tons",
    description: "PHEPPL maintains a modern fleet of all-terrain hydraulic mobile cranes, crawler cranes, and heavy multi-axle modular trailers (SPMT) to mobilize and erect massive prefabricated modules safely.",
    imageUrl: "/images/services/service_hero_architecture_1778183618044.webp",
    specs: [
      "160-Ton and 250-Ton all-terrain mobile hydraulic telescopic cranes",
      "80-Ton and 100-Ton crawler cranes for continuous yard and site duty",
      "Heavy hydraulic jacking towers and strand jack systems",
      "Certified rigging tackle, spreader beams, and load-monitoring shackles",
    ],
  },
  {
    _id: "infra-4",
    title: "Metallurgical Testing & NDT Quality Lab",
    category: "QA/QC & NDT Laboratory",
    location: "Central Works Lab, Coimbatore",
    capacity: "Full In-House Destructive & Non-Destructive Testing",
    description: "Our in-house quality assurance laboratory verifies raw material chemistry, mechanical tensile and Charpy V-notch impact strength, alongside 100% non-destructive examination of structural welds.",
    imageUrl: "/images/services/infrastructure.webp",
    specs: [
      "Digital Phased Array Ultrasonic Testing (PAUT) & TOFD systems",
      "Electromagnetic yoke Magnetic Particle Inspection (MPI)",
      "Universal Testing Machine (UTM) for tensile and bend tests up to 1000 kN",
      "Positive Material Identification (PMI) optical emission spectrometer",
    ],
  },
];

export const fallbackCareers: CareerData[] = [
  {
    _id: "car-1",
    title: "Welder",
    department: "Fabrication & Welding",
    location: "Coimbatore",
    type: "Full Time",
    experience: "Fresher & Experienced",
    description: "Fresher and experienced candidates.",
    responsibilities: [],
    requirements: [],
    deadline: "Open until filled",
  },
  {
    _id: "car-2",
    title: "Fitter",
    department: "Fabrication & Fitting",
    location: "Coimbatore",
    type: "Full Time",
    experience: "Fresher & Experienced",
    description: "Fresher and experienced candidates.",
    responsibilities: [],
    requirements: [],
    deadline: "Open until filled",
  },
  {
    _id: "car-3",
    title: "Helper",
    department: "Site & Yard Support",
    location: "Coimbatore",
    type: "Full Time",
    experience: "Fresher & Experienced",
    description: "Fresher and experienced candidates.",
    responsibilities: [],
    requirements: [],
    deadline: "Open until filled",
  },
];

