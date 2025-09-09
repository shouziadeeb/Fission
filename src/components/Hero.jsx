// src/components/Hero.jsx
import { motion } from "framer-motion";
import GraphAnimation from "./GraphAnimation";

const Hero = () => {
  const items = [
    "🔥 Big Sale",
    "🚀 New Launch",
    "🎉 Limited Offer",
    "⭐ Join Now",
  ];
  return (
    <section className="w-screen md:h-screen  bg-gradient-to-r from-black via-gray-900  to-black text-white flex flex-col justify-center ">
      <div className="flex flex-col md:flex-row h-full w-full items-center justify-center gap-5">
        <div>
          <GraphAnimation />
        </div>
        <div className="max-w-5xl px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl font-extrabold leading-tight"
          >
            We Design Experiences
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-6 text-lg md:text-xl text-gray-300"
          >
            Transforming brands and businesses through creative design, modern
            technology, and impactful storytelling.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 px-8 py-3 bg-blue-900 text-white font-bold rounded-lg shadow-lg"
          >
            Explore Work
          </motion.button>
        </div>
      </div>
      <div className="overflow-hidden static  md:absolute md:bottom-10 w-full py-3">
        <motion.div
          className="flex space-x-16 text-white text-xl font-bold"
          animate={{ x: ["100%", "-100%"] }} // move from right to left
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 12, // slower = larger duration
            ease: "linear",
          }}
        >
          {items.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
