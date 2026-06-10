export interface Project {
  slug: string;
  title: string;
  category: "Civil Engineering" | "Interior Design" | "Academic" | "Research";
  description: string;
  tools: string[];
  completionDate: string;
  image: string;
  overview: string;
  objectives: string[];
  methodology: string;
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  images: string[];
  lessonsLearned: string[];
}

export const projects: Project[] = [
  {
    slug: "residential-building-design",
    title: "Residential Building Design",
    category: "Civil Engineering",
    description: "Comprehensive structural and architectural design for a multi-story residential complex.",
    tools: ["AutoCAD", "Revit", "ETABS"],
    completionDate: "2023",
    image: "/images/projects/residential.svg",
    overview: "A complete civil engineering design project for a 5-story residential building including structural analysis, foundation design, and construction documentation.",
    objectives: [
      "Develop a safe and cost-effective structural design",
      "Ensure compliance with local building codes",
      "Optimize material usage without compromising safety",
    ],
    methodology: "Utilized finite element analysis for structural load calculations and employed BIM workflows for collaborative design documentation.",
    challenges: [
      "Complex soil conditions requiring deep foundation design",
      "Tight urban site constraints affecting construction logistics",
    ],
    solutions: [
      "Conducted geotechnical surveys to inform pile foundation design",
      "Implemented phased construction sequencing to minimize site disruption",
    ],
    outcomes: [
      "Successfully delivered design documentation within budget",
      "Achieved structural safety factor exceeding regulatory requirements",
    ],
    images: ["/images/projects/residential-1.svg", "/images/projects/residential-2.svg"],
    lessonsLearned: [
      "Early geotechnical assessment is critical for foundation decisions",
      "BIM collaboration reduces design conflicts significantly",
    ],
  },
  {
    slug: "commercial-interiors",
    title: "Commercial Interior Renovation",
    category: "Interior Design",
    description: "Modern workspace redesign focusing on functionality, aesthetics, and employee well-being.",
    tools: ["SketchUp", "3ds Max", "Adobe Photoshop"],
    completionDate: "2022",
    image: "/images/projects/commercial.svg",
    overview: "Redesigned a 500 sqm commercial office space to improve productivity, natural lighting, and collaborative zones.",
    objectives: [
      "Create an open-plan layout that encourages collaboration",
      "Maximize natural light penetration",
      "Select sustainable and durable materials",
    ],
    methodology: "Conducted user interviews and space utilization studies before developing conceptual designs and 3D visualizations.",
    challenges: [
      "Limited budget requiring creative material substitutions",
      "Minimizing disruption to ongoing business operations",
    ],
    solutions: [
      "Sourced locally manufactured furniture to reduce costs",
      "Scheduled construction phases during off-peak hours",
    ],
    outcomes: [
      "Employee satisfaction scores improved by 35%",
      "Energy consumption reduced by 15% due to optimized lighting",
    ],
    images: ["/images/projects/commercial-1.svg", "/images/projects/commercial-2.svg"],
    lessonsLearned: [
      "User-centered design significantly impacts workplace satisfaction",
      "Phased execution is essential for live business environments",
    ],
  },
  {
    slug: "masters-research",
    title: "Master's Research — Service Innovation",
    category: "Academic",
    description: "Investigated service design methodologies for improving public infrastructure services.",
    tools: ["Miro", "SPSS", "LaTeX"],
    completionDate: "2024",
    image: "/images/projects/research.svg",
    overview: "A master-level research project exploring how service design thinking can be applied to public infrastructure maintenance services.",
    objectives: [
      "Identify pain points in current public service delivery",
      "Propose a service innovation framework",
      "Validate improvements through stakeholder feedback",
    ],
    methodology: "Mixed-methods approach combining qualitative interviews, quantitative surveys, and co-design workshops with stakeholders.",
    challenges: [
      "Accessing diverse stakeholder groups",
      "Balancing academic rigor with practical applicability",
    ],
    solutions: [
      "Leveraged professional networks for participant recruitment",
      "Used action research to iteratively validate proposals",
    ],
    outcomes: [
      "Published findings in a peer-reviewed conference",
      "Framework adopted by a municipal department for pilot testing",
    ],
    images: ["/images/projects/research-1.svg"],
    lessonsLearned: [
      "Co-design workshops yield richer insights than surveys alone",
      "Academic-practitioner collaboration strengthens impact",
    ],
  },
  {
    slug: "strategic-development-plan",
    title: "Strategic Development Plan",
    category: "Research",
    description: "Comprehensive strategic analysis and development plan for regional infrastructure growth.",
    tools: ["Excel", "Power BI", "ArcGIS"],
    completionDate: "2021",
    image: "/images/projects/strategic.svg",
    overview: "Developed a 10-year strategic infrastructure development plan for a growing municipality, integrating transportation, housing, and utilities.",
    objectives: [
      "Forecast population growth and infrastructure demand",
      "Prioritize capital investments based on ROI analysis",
      "Align development with sustainability goals",
    ],
    methodology: "Population projection modeling, infrastructure capacity assessment, and multi-criteria decision analysis for investment prioritization.",
    challenges: [
      "Coordinating data from multiple government departments",
      "Uncertainties in long-term economic forecasting",
    ],
    solutions: [
      "Established a centralized data repository with automated updates",
      "Developed scenario-based planning for economic variability",
    ],
    outcomes: [
      "Plan approved by municipal council",
      "Identified €2M in potential cost savings through coordinated scheduling",
    ],
    images: ["/images/projects/strategic-1.svg"],
    lessonsLearned: [
      "Data interoperability is the foundation of integrated planning",
      "Scenario planning builds resilience against uncertainty",
    ],
  },
];

export const projectCategories = [
  "All",
  "Civil Engineering",
  "Interior Design",
  "Academic",
  "Research",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
