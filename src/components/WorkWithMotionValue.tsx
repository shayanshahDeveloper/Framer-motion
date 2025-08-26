import { motion, useSpring } from "motion/react";
import type { ChangeEvent } from "react";

const WorkWithMotionValue = () => {
  // const scale = useMotionValue(1);

  // Instead of using motion value why we not use Spring for beter animation

  const scale = useSpring(1);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    scale.set(parseFloat(e.target.value));
  };

  return (
    <div>
      <motion.div className="box" style={{ scale }} />

      <input
        type="range"
        min={0.5}
        max={5}
        defaultValue={1}
        step={0.01}
        onChange={handleChange}
      />
    </div>
  );
};

export default WorkWithMotionValue;
