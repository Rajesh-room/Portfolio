"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Pencil,
  CalendarClock,
  HardHat,
  Sofa,
  Calculator,
  Target,
  Search,
  Layers,
  TrendingUp,
  Users,
  MessageCircle,
  LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, LucideIcon> = {
  Building2,
  Pencil,
  CalendarClock,
  HardHat,
  Sofa,
  Calculator,
  Target,
  Search,
  Layers,
  TrendingUp,
  Users,
  MessageCircle,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="bg-white py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Skills & Expertise"
          subtitle="A comprehensive skill set spanning technical engineering and professional management domains."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
            >
              <h3 className="mb-6 text-2xl font-heading font-semibold text-primary">
                {category.title}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {category.skills.map((skill, idx) => {
                  const Icon = iconMap[skill.icon] || Building2;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-accent/20"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon size={22} />
                      </div>
                      <span className="text-base font-medium text-primary">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
