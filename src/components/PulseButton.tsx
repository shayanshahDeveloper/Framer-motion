import { easeInOut, motion } from "motion/react";

const PulseButton = () => {
  return (
    <div>
      <motion.div
        className="box"
        animate={{
          rotate: [0, 180, 0, 180, 0],
          scale:[1,2,1]

         }}
        transition={{
          duration: 0.9,
          ease: easeInOut,
          repeat: Infinity,
          repeatDelay: 0.2,
        }}
      />
    </div>
  );
};

export default PulseButton;
