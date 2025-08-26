import { motion, spring } from "motion/react";

const WhileTap = () => {
  return (
    <div>
      <h1
        className="px-5 py-1 bg-pink-500  rounded-md
      "
      >
        While Tap
      </h1>

      <motion.div
        className="box mt-20"
        whileTap={{ scale: 0.6, backgroundColor: "crimson" }}
        transition={{ type: spring, stiffness: 300 }}
      />
    </div>
  );
};

export default WhileTap;
