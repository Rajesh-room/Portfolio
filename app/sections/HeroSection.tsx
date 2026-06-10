"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/SocialLinks";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 py-24">
      <div className="mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-8 h-40 w-40 overflow-hidden rounded-full border-4 border-accent/20 shadow-xl sm:h-52 sm:w-52"
        >
          <Image
            src="/images/profile.svg"
            alt="Rajesh Kumar Shah professional portrait"
            width={208}
            height={208}
            className="h-full w-full object-cover"
            priority
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl font-heading font-bold tracking-tight text-primary sm:text-5xl md:text-6xl"
        >
          Rajesh Kumar Shah
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-4 text-lg font-medium text-secondary sm:text-xl"
        >
          Civil Engineer | Interior Design Professional | Project Manager |
          Service Innovation & Design Student
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-secondary/80"
        >
          Building structures, designing spaces, and innovating services.
          Dedicated to creating sustainable solutions that connect engineering
          excellence with human-centered design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button href="/projects" variant="primary" size="md">
            View Projects
          </Button>
          <Button href="/contact" variant="outline" size="md">
            Contact Me
          </Button>
          <Button href="/cv.pdf" variant="secondary" size="md">
            Download CV
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-12 flex justify-center"
        >
          <SocialLinks iconSize={24} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <a href="#about" aria-label="Scroll to about section">
          <ArrowDown className="h-6 w-6 text-secondary" />
        </a>
      </motion.div>
    </section>
  );
}
