import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  targetNumber: number;
  suffix?: string;
  className?: string;
}

const AnimatedCounter = ({
  targetNumber,
  suffix = "",
  className = "",
}: AnimatedCounterProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    const controls = animate(count, targetNumber, { duration: 1 });
    const unsubscribe = rounded.on("change", (v) => setDisplayNumber(v));

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [targetNumber]);

  return (
    <motion.span
      className={`text-3xl md:text-5xl font-light block group-hover:scale-105 transition-transform duration-300 ${className}`}
    >
      {displayNumber}
      {suffix}
    </motion.span>
  );
};

export default AnimatedCounter;
