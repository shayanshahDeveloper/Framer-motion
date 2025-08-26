import { motion } from "motion/react";
import { useState } from "react";

const imagePath = [
  "https://images.unsplash.com/photo-1755845711249-32cfcdcabfeb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1755510603500-e32c82143ef1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1755097844128-d60e638a6175?q=80&w=923&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://plus.unsplash.com/premium_photo-1755742204313-c49cf4a8971c?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

const parentVariant = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      staggerDirection: 1,
    },
  },
};

const chidlrenVariant = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

const ShowImageGallery = () => {
  const [showImage, setShowImage] = useState(false);

  const handleClick = () => setShowImage((prev) => !prev);

  return (
    <div>
      <button
        onClick={handleClick}
        className="px-5 py-1 bg-yellow-400 text-black font-bold mb-5 ml-[2rem]"
      >
        {showImage ? "Hidden" : "Show Image"}
      </button>

      <motion.div
        className="flex"
        variants={parentVariant}
        initial="hidden"
        animate={showImage ? "visible" : "hidden"}
      >
        {imagePath.map((image, index) => (
          <motion.img
            variants={chidlrenVariant}
            src={image}
            alt={`Gallery image ${index + 1}`}
            className="ml-[2rem] w-[300px] rounded"
          />
        ))}
      </motion.div>
    </div>
  );
};

export default ShowImageGallery;
