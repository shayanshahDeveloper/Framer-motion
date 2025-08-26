import { motion, useScroll, useTransform } from "motion/react";

const UseScrollExample = () => {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 1000], [1, 0.5]);
  const borderRadius = useTransform(scrollY, [0, 1000], ["0%", "50%"]);

  return (
    <div className="relative overflow-hidden mt-200">
      <motion.img
        src="https://images.unsplash.com/photo-1755845711249-32cfcdcabfeb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Back"
        className=" inset-0 w-full h-full object-cover mt-50"
        style={{ scale, borderRadius }}
      />
    </div>
  );
};

export default UseScrollExample;
