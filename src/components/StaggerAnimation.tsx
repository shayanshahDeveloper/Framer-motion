import { motion } from "motion/react";

const parentVarinat = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.8,
    },
  },
};

const childrenVariant = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const StaggerAnimation = () => {
  return (
    <motion.div variants={parentVarinat} initial="hidden" animate="visible">
      {[...Array(5)].map((_, index) => (
        <motion.div key={index} className="box" variants={childrenVariant} />
      ))}
    </motion.div>
  );
};

export default StaggerAnimation;
