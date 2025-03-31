"use client";

import { motion } from "framer-motion";
import { Twitter, Mail, ExternalLink } from "lucide-react";

interface ContactLink {
  name: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}

const contactLinks: ContactLink[] = [
  {
    name: "X (Twitter)",
    href: "https://twitter.com/",
    icon: <Twitter className="w-5 h-5" />,
    color: "#219C90",
  },
  {
    name: "Email",
    href: "mailto:kraken.cooking@gmail.com",
    icon: <Mail className="w-5 h-5" />,
    color: "#FFF455",
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/freelancers/",
    icon: <ExternalLink className="w-5 h-5" />,
    color: "#FFC700",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const ContactButton = ({ link }: { link: ContactLink }) => {
  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 transition-colors hover:border-white/20"
      variants={fadeInUp}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="transition-colors" style={{ color: link.color }}>
        {link.icon}
      </span>
      <span className="text-sm text-white/60 transition-colors group-hover:text-white/80">
        {link.name}
      </span>
      {/* Retro grid overlay */}
      <div className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,transparent_0%,transparent_50%,rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.03)_100%)] bg-[length:4px_4px]" />
    </motion.a>
  );
};

export const FooterSection = () => {
  return (
    <motion.footer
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
      <motion.div
        className="border-t border-white/10 mb-6"
        variants={fadeInUp}
      ></motion.div>

      <motion.h3
        className="text-sm font-light mb-8 flex items-center"
        variants={fadeInUp}
      >
        GET IN TOUCH
        <span className="ml-2 inline-block w-4 h-4 rounded-full border border-[#219C90] relative">
          <span className="absolute inset-1 bg-[#219C90] rounded-full"></span>
        </span>
      </motion.h3>

      <motion.p className="text-white/60 mb-8 max-w-xl" variants={fadeInUp}>
        Feel free to reach out for collaborations or just a friendly hello! I'm
        always open to discussing new projects, creative ideas, or
        opportunities.
      </motion.p>

      <motion.div
        className="flex flex-wrap gap-4"
        variants={{
          animate: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {contactLinks.map((link) => (
          <ContactButton key={link.name} link={link} />
        ))}
      </motion.div>

      <motion.p
        className="mt-16 text-sm text-white/40 text-center"
        variants={fadeInUp}
      >
        © {new Date().getFullYear()} Kraken. All rights reserved.
      </motion.p>
    </motion.footer>
  );
};
