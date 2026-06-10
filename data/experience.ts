export interface Experience {
  position: string;
  organization: string;
  duration: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    position: "Project Manager",
    organization: "Construction Firm",
    duration: "2022 – Present",
    achievements: [
      "Led cross-functional teams on residential and commercial projects",
      "Improved project delivery timelines by 20% through optimized scheduling",
      "Managed budgets exceeding €500K with zero overruns",
    ],
  },
  {
    position: "Civil Engineer",
    organization: "Engineering Consultancy",
    duration: "2019 – 2022",
    achievements: [
      "Designed and supervised structural works for 10+ buildings",
      "Collaborated with architects and contractors on site planning",
      "Ensured compliance with local building codes and safety standards",
    ],
  },
  {
    position: "Interior Design Assistant",
    organization: "Design Studio",
    duration: "2017 – 2019",
    achievements: [
      "Assisted in space planning and material selection for residential projects",
      "Created 3D visualizations and mood boards for client presentations",
      "Managed vendor relationships and procurement workflows",
    ],
  },
];
