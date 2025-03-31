import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const HighlightTextOnScroll = ({ text }: { text: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });

  const words = text.split(" ");

  return (
    <p ref={ref}>
      {words.map((word, index) => {
        // Create a unique scroll-based animation for each word
        const start = index / words.length;
        const end = (index + 1) / words.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.3, 1]);
        const color = useTransform(
          scrollYProgress,
          [start, end],
          ["#oklch(0.707 0.022 261.325)", "#fff"]
        );

        return (
          <motion.span
            key={index}
            style={{ opacity, color }}
            className="inline-block ml-1"
          >
            {word}
          </motion.span>
        );
      })}
    </p>
  );
};

export default HighlightTextOnScroll;
