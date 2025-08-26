import { motion, spring } from "motion/react";

const Card = () => {
  return (
    <motion.div
      whileHover={{ scale: 1.2, rotate: 2 }}
      whileTap={{ scale: 0.8 }}
      drag
      dragConstraints={{
        top: -50,
        left: -50,
        bottom: 50,
        right: 50,
      }}
      dragElastic={0.2}
      transition={{ type: spring, stiffness: 300 }}
      className="max-w-sm mx-auto rounded-lg bg-white"
    >
      <img
        className="h-48 w-full  object-cover"
        src="https://images.unsplash.com/photo-1755677304075-d3357863b1f5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Card"
      />

      <div className="p-6">
        <h3 className="text-black text-xl font-semibold w-fit p-2 rounded-sm mb-1">
          Card Title
        </h3>
        <p className=" text-black">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem,
          enim!
        </p>

        <button className="text-white px-3 py-1 bg-pink-500 mt-2 rounded-md">
          Learn more
        </button>
      </div>
    </motion.div>
  );
};

export default Card;
