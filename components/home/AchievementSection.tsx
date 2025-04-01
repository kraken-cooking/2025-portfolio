"use client";

import { motion, useInView } from "framer-motion";

import { useRef } from "react";
import AnimatedCounter from "@/components/animation/AnimatedCounter";

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const achievements = [
  {
    number: 7,
    label: "International Awards",
    color: "hover:border-[#219C90]/40",
  },
  { number: 50, label: "Projects", color: "hover:border-[#FFF455]/40" },
  { number: 8, label: "Years Experience", color: "hover:border-[#FFC700]/40" },
  { number: 130, label: "Client ROI", color: "hover:border-[#EE4E4E]/40" },
];

const fadeInUp = {
  initial: { opacity: 0.1, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const AnimatedAchievement = ({
  value,
  label,
  color,
}: {
  value: number;
  label: string;
  color: string;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const getTextColor = () => {
    if (color.includes("219C90")) return "text-[#219C90]";
    if (color.includes("FFF455")) return "text-[#FFF455]";
    if (color.includes("FFC700")) return "text-[#FFC700]";
    if (color.includes("EE4E4E")) return "text-[#EE4E4E]";
    return "text-white";
  };

  return (
    <motion.div
      ref={ref}
      className={`group relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 ${color}`}
      variants={fadeInUp}
    >
      <div className="space-y-2">
        {isInView ? (
          <AnimatedCounter
            targetNumber={value}
            suffix={
              label === "Projects" ? "+" : label === "Client ROI" ? "%" : ""
            }
            className={getTextColor()}
          />
        ) : (
          <p className="text-3xl md:text-5xl">0</p>
        )}
        <span className="text-gray-400 md:text-lg block">{label}</span>
      </div>
      {/* Hover effect border */}
      <div className="absolute inset-0 border border-transparent rounded-2xl transition-all duration-300 group-hover:border-opacity-20"></div>
    </motion.div>
  );
};

export const AchievementSection = () => {
  return (
    <section>
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="mb-8"
      >
        <motion.h3
          className="text-sm font-light mb-8 flex items-center"
          variants={fadeInUp}
        >
          ACHIEVEMENTS
          <span className="ml-2 inline-block w-4 h-4 rounded-full border border-[#219C90] relative">
            <span className="absolute inset-1 bg-[#219C90] rounded-full"></span>
          </span>
        </motion.h3>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
        >
          {achievements.map((achievement) => (
            <AnimatedAchievement
              key={achievement.label}
              value={achievement.number}
              label={achievement.label}
              color={achievement.color}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
