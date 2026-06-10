export interface Skill {
  name: string;
  icon: string; // lucide icon name
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Technical Skills",
    skills: [
      { name: "Civil Engineering", icon: "Building2" },
      { name: "AutoCAD", icon: "Pencil" },
      { name: "Project Scheduling", icon: "CalendarClock" },
      { name: "Construction Management", icon: "HardHat" },
      { name: "Interior Design", icon: "Sofa" },
      { name: "Quantity Surveying", icon: "Calculator" },
    ],
  },
  {
    title: "Professional Skills",
    skills: [
      { name: "Strategic Planning", icon: "Target" },
      { name: "Research", icon: "Search" },
      { name: "Service Design", icon: "Layers" },
      { name: "Marketing", icon: "TrendingUp" },
      { name: "Leadership", icon: "Users" },
      { name: "Communication", icon: "MessageCircle" },
    ],
  },
];
