import { motion, useMotionValue, useSpring } from "motion/react";
import type { ChangeEvent } from "react";

const UseMotionValueExmaple = () => {
  // const scale = useMotionValue(1);

  // using Spring Hook for the Better Animation
  const scale = useSpring(1);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    scale.set(parseFloat(e.target.value));
  };

  return (
    <div>
      <motion.button className="box" style={{ scale }} />

      <div className="mt-[4rem]">
        <input
          type="range"
          min={0.5}
          max={5}
          step={0.01}
          defaultValue={1}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};

export default UseMotionValueExmaple;
