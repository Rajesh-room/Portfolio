"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="About Me"
          subtitle="A passionate professional bridging engineering precision with creative design thinking."
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl shadow-xl"
          >
            <Image
              src="/images/about.svg"
              alt="Rajesh Kumar Shah working in a professional setting"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-xl font-heading font-semibold text-primary">
                Professional Summary
              </h3>
              <p className="mt-2 text-secondary leading-relaxed">
                I am a multidisciplinary professional with expertise in civil
                engineering, interior design, and project management. Currently
                advancing my knowledge in Service Innovation and Design, I bring
                a unique blend of technical rigor and creative problem-solving to
                every project.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold text-primary">
                Educational Background
              </h3>
                <p className="mt-2 text-secondary leading-relaxed">
                Master's in Service Innovation and Design (ongoing), Bachelor's
                in Civil Engineering. Continuously investing in professional
                development through certifications in project management and
                design thinking.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold text-primary">
                Career Journey
              </h3>
              <p className="mt-2 text-secondary leading-relaxed">
                From structural design and site supervision to leading
                multidisciplinary teams, my career has been defined by a
                commitment to quality, safety, and innovation. I have contributed
                to projects across residential, commercial, and public
                infrastructure sectors.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-heading font-semibold text-primary">
                Professional Vision
              </h3>
              <p className="mt-2 text-secondary leading-relaxed">
                To leverage engineering expertise and design innovation in
                creating sustainable, human-centered environments. I believe the
                future of construction lies at the intersection of technology,
                sustainability, and user experience.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
