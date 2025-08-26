import { easeInOut, motion, spring } from "motion/react";

const Whilehover = () => {
  return (
    <div>
      <motion.h3
        whileHover={{ scale: 1.1, translateY: -10 }}
        transition={{ type: spring, stiffness: 300 }}
        className="px-5 py-2 bg-blue-500 rounded-md cursor-pointer"
      >
        While Hover
      </motion.h3>

      <motion.div
        whileHover={{ scale: 1.5, rotate: 10 }}
        transition={{ type: spring, stiffness: 300 }}
        className="box mt-10"
      ></motion.div>

      <br />

      <div className="flex justify-center items-center mt-30 space-x-2">
        {[...Array(3)].map((_, index) => (
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 0.8,
              ease: easeInOut,
              repeat: Infinity,
              repeatDelay: index * 0.1,
            }}
            key={index}
            className="w-5 h-5 bg-blue-400 rounded-full"
          />
        ))}
      </div>
    </div>
  );
};

export default Whilehover;
