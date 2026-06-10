"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { experiences } from "@/data/experience";

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title="Experience Highlights"
          subtitle="A journey of growth, leadership, and impactful contributions across engineering and design."
        />

        <div className="relative mt-12">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 md:left-1/2 md:-translate-x-px" />

          {experiences.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative mb-12 flex items-center md:justify-center ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-4 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-accent shadow md:left-1/2">
                  <Briefcase size={14} className="text-white" />
                </div>

                {/* Content card */}
                <div
                  className={`ml-12 w-full rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:ml-0 md:w-[45%] ${
                    isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                  }`}
                >
                  <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                    {exp.duration}
                  </span>
                  <h3 className="mt-3 text-lg font-heading font-semibold text-primary">
                    {exp.position}
                  </h3>
                  <p className="text-sm font-medium text-secondary">
                    {exp.organization}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.achievements.map((achievement, aIdx) => (
                      <li
                        key={aIdx}
                        className="flex items-start gap-2 text-sm text-secondary/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
