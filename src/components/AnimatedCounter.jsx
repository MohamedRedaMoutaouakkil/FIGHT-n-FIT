import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const AnimatedCounter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      onUpdate(latest) {
        setCount(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <motion.div ref={ref} className="text-center">
      <p className="font-display text-5xl text-gym-black">
        {count}
        {suffix}
      </p>
    </motion.div>
  );
};

export default AnimatedCounter;
