import { motion } from "motion/react";

const Drag = () => {
  return (
    <div>
      <h1
        className="px-5 py-1 bg-pink-500  rounded-md
      "
      >
        Drag
      </h1>

      {/* Motion Drag */}

      <motion.div
        className="box mt-10"
        drag
        dragConstraints={{
          top: -50,
          left: -50,
          bottom: 50,
          right: 50,
        }}
      />
    </div>
  );
};

export default Drag;
