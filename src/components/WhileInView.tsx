import { motion } from "motion/react";

const WhileInView = () => {
  return (
    <div className="flex justify-center items-start mt-[30rem]">
      <div className="h-[200vh] w-full justify-center items-center">
              <motion.div
        
                  initial={{scale:0,opacity:0}}
                  whileInView={{scale:1,opacity:1 }}
                  
                  
                  
                  className="bg-white rounded-lg p-6 shadow-lg text-center">
          <h2 className="text-2xl font-bold mb-2 text-black">Amazing Card</h2>

          <p className="text-gray-600">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officia
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default WhileInView;
