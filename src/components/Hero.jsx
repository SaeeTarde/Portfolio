import { motion } from "framer-motion";

const Hero = () => {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-5xl font-bold"
    >
      Hello, I'm Yuki
    </motion.h1>
  );
};

export default Hero;
