import { motion, spring } from "motion/react";

const AnimatedVarinats = {
  initial: {
    scale: 1,
    rotate: 0,
    skew: 0,
  }, 

  hover: {
    scale: 1.05,
    rotate: 15,
    skew: "10deg",
    backgroundColor: "pink",
    transition: { duration: 0.3 },
  },

  click: {
    scale: 0.9,
    rotate: -15,
    transition: { duration: 0.3 },
  },
};

const AnimatedShape = () => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="w-40 h-40 bg-blue-400 rounded-lg"
        variants={AnimatedVarinats}
        initial="initial"
        whileHover="hover"
        whileTap="click"
        transition={{ type: spring, stiffness: 300 }}
      />
    </div>
  );
};

export default AnimatedShape;
