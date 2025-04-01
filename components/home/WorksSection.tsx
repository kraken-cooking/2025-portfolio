import { motion, useInView, UseInViewOptions } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";
import Link from "next/link";
import { ReactNode } from "react";

type WorkCategory = "All" | "WEB" | "MOBILE" | "TOOLS";

interface Work {
  id: number;
  title: string;
  image: string;
  category: WorkCategory[];
  link?: string;
}

const works: Work[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    image: "/works/ecommerce.webp",
    category: ["WEB"],
    link: "https://example.com/ecommerce",
  },
  {
    id: 2,
    title: "Portfolio Website",
    image: "/works/portfolio.webp",
    category: ["WEB"],
    link: "https://example.com/portfolio",
  },
  {
    id: 3,
    title: "Fitness Tracking App",
    image: "/works/fitness-app.webp",
    category: ["MOBILE"],
    link: "https://example.com/fitness-app",
  },
  {
    id: 4,
    title: "Food Delivery App",
    image: "/works/food-delivery.webp",
    category: ["MOBILE"],
    link: "https://example.com/food-delivery",
  },
];

const categories: WorkCategory[] = ["All", "WEB", "MOBILE", "TOOLS"];

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const AnimatedListItem = ({ children }: { children: ReactNode }) => {
  return (
    <motion.div variants={fadeInUp}>
      <div className="group relative bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-[#219C90]">
        {children}
      </div>
    </motion.div>
  );
};

export const WorksSection = () => {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>("All");

  const filteredWorks = works.filter((work) =>
    activeCategory === "All" ? true : work.category.includes(activeCategory)
  );

  return (
    <section>
      {/* Section Title */}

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
          className="text-sm font-light mb-8 flex items-center"
          variants={fadeInUp}
        >
          RECENT WORKS
          <span className="ml-2 inline-block w-5 h-5 relative">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="8"
                stroke="#219C90"
                strokeWidth="2"
                className="opacity-40"
              />
              <path
                d="M12 8v4l3 3"
                stroke="#219C90"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </motion.h3>

        {/* Filter Categories */}
        <motion.div className="flex flex-wrap gap-4 mb-12" variants={fadeInUp}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1 md:px-6 md:py-2 rounded-full text-sm transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#219C90] text-white"
                  : "bg-[#0a0a0a] text-gray-400 hover:border-[#219C90]/40 border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Works Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
        >
          {filteredWorks.map((work) => (
            <AnimatedListItem key={work.id}>
              <Link href={work.link || "#"} target="_blank" className="block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20" />
                </div>
                <div className="p-6">
                  <h3 className="text-white text-lg font-light mb-3">
                    {work.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {work.category.map((cat) => (
                      <span
                        key={cat}
                        className="text-xs text-[#219C90] bg-[#219C90]/10 px-3 py-1 rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </AnimatedListItem>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
