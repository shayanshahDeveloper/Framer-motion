import { motion } from "motion/react";
import { useState } from "react";

// Create a Variants Object

const variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1.5 },
  exit: { opacity: 0, scale: 0.5 },
};

const Variants = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div>
      <h1 className="mb-20">Variants in Framer Motion</h1>

      <motion.div
        className="box"
        //   variants as Inline

        // variants={{
        //   hidden: { opacity: 0, scale: 0.8 },
        //   visible: { opacity: 1, scale: 1.5 },
        //   exit: { opacity: 0, scale: 0.5 },
        // }}

        //   varinats As object

        variants={variants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        exit="exit"
        transition={{ duration: 1 }}
        onClick={() => setIsVisible(!isVisible)}
      />
    </div>
  );
};

export default Variants;
