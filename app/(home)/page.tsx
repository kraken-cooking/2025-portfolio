"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { WorksSection } from "@/components/home/WorksSection";
import { AchievementSection } from "@/components/home/AchievementSection";
import HighlightTextOnScroll from "@/components/animation/HighlightTextOnScroll";
import { SkillsSection } from "@/components/home/SkillsSection";
import { FooterSection } from "@/components/home/FooterSection";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const Page = () => {
  return (
    <main className="min-h-screen bg-[#111111] text-white p-8 md:p-16">
      {/* Hero Section */}
      <motion.div
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        {/* Image Section */}
        <motion.div className="relative group" variants={fadeInUp}>
          <div className="z-20 relative w-full aspect-square bg-[#c3ff00] overflow-hidden">
            <Image
              src="/logo.png"
              alt="Profile"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority
            />
          </div>
          {/* Decorative elements */}
          <div className="absolute z-10 top-4 -left-4 w-full h-full border border-[#c3ff00]/20"></div>
        </motion.div>

        {/* Content Section */}
        <motion.div className="space-y-8" variants={fadeInUp}>
          <div>
            <p className="text-sm uppercase tracking-wider mb-2">
              INTRODUCTION
            </p>
            <h1 className="text-4xl md:text-5xl font-light mb-2">
              Hello, I'm <span className="text-[#c3ff00]">Kraken</span>
            </h1>
            <h2 className="text-4xl md:text-5xl font-light text-[#c3ff00] flex items-center">
              Full Stack Developer
            </h2>
          </div>

          <div className="text-gray-400 text-lg leading-relaxed">
            <HighlightTextOnScroll text="As a passionate full stack developer, I craft digital experiences that combine beautiful design with powerful functionality. My work spans across various technologies and industries, creating impactful solutions for modern challenges." />
          </div>
        </motion.div>
      </motion.div>

      <div className="max-w-7xl px-2 md:px-4 mx-auto">
        <AchievementSection />

        <WorksSection />

        <SkillsSection />

        <FooterSection />
      </div>
    </main>
  );
};

export default Page;
