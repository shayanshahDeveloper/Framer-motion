import { easeInOut, motion } from "motion/react";

const Loader = () => {
  return (
    <div className="flex justify-center items-center space-x-2 mt-30">
      {[...Array(3)].map((_, index) => (
        <motion.div
          key={index}
          className="w-4 h-4 bg-teal-500 rounded-full"
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 0.8,
            ease: easeInOut,
            repeat: Infinity,
            repeatDelay: index * 0.1,
          }}
        />
      ))}
    </div>
  );
};

export default Loader;
