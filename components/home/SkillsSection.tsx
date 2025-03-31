"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  level: number;
  category: string;
  color: string;
}

const skills: Skill[] = [
  // Frontend Development
  { name: "React/Next.js", level: 95, category: "Frontend", color: "#219C90" },
  { name: "Vue/Nuxt", level: 88, category: "Frontend", color: "#219C90" },
  { name: "Framer Motion", level: 85, category: "Frontend", color: "#219C90" },

  // Mobile Development
  { name: "iOS Development", level: 85, category: "Mobile", color: "#FFF455" },
  {
    name: "Android Development",
    level: 85,
    category: "Mobile",
    color: "#FFF455",
  },
  { name: "App Performance", level: 85, category: "Mobile", color: "#FFF455" },

  // Backend Development
  { name: "RESTful APIs", level: 90, category: "Backend", color: "#FFC700" },
  { name: "WebSocket", level: 82, category: "Backend", color: "#FFC700" },

  // Database & Cloud
  { name: "MongoDB", level: 88, category: "Infrastructure", color: "#EE4E4E" },
  {
    name: "PostgreSQL",
    level: 85,
    category: "Infrastructure",
    color: "#EE4E4E",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const SkillBar = ({ skill }: { skill: Skill }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="relative mb-6"
      variants={fadeInUp}
      initial="initial"
      animate={isInView ? "animate" : "initial"}
    >
      <div className="text-sm md:text-base flex justify-between mb-2">
        <span className="text-white/80">{skill.name}</span>
        <span className="text-white/60">{skill.level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: skill.color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      {/* Retro grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_100%)] bg-[length:4px_4px]" />
    </motion.div>
  );
};

const SkillCategory = ({
  category,
  skills: categorySkills,
}: {
  category: string;
  skills: Skill[];
}) => {
  return (
    <div className="mb-6 md:mb-12">
      <motion.h4
        className="md:text-lg font-light mb-6 flex items-center"
        variants={fadeInUp}
      >
        {category}
        <span
          className="ml-2 inline-block w-3 h-3 rounded-full"
          style={{
            backgroundColor: categorySkills[0].color,
            opacity: 0.8,
          }}
        />
      </motion.h4>
      <div className="space-y-4">
        {categorySkills.map((skill) => (
          <SkillBar key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
};

export const SkillsSection = () => {
  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <section>
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.4,
            },
          },
        }}
        className="mb-8"
      >
        <motion.h3
          className="text-sm font-light mb-12 flex items-center"
          variants={fadeInUp}
        >
          SKILLS
          <span className="ml-2 inline-block w-4 h-4 rounded-full border border-[#219C90] relative">
            <span className="absolute inset-1 bg-[#219C90] rounded-full"></span>
          </span>
        </motion.h3>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-12"
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.4,
              },
            },
          }}
        >
          {Object.entries(skillsByCategory).map(
            ([category, categorySkills]) => (
              <SkillCategory
                key={category}
                category={category}
                skills={categorySkills}
              />
            )
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};
