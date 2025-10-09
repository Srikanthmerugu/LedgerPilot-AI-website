import React from "react";
import { motion } from "framer-motion";

const cubeColors = [
  "bg-red-600",
  "bg-red-500",
  "bg-red-400",
  "bg-gray-700",
  "bg-gray-600",
  "bg-gray-500",
  "bg-white",
];

const cubeVariants = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
  scale: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

const pillarVariants = {
  float: {
    y: [0, -20, 0],
    opacity: [0.3, 0.7, 0.3],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
    },
  },
};

const Cube = ({ color, height, delay }) => (
  <motion.div
    className={`relative ${color} rounded-sm shadow-lg`}
    style={{ height: `${height}px`, width: "40px" }}
    variants={cubeVariants}
    animate="float"
    transition={{ delay }}
  >
    {/* Top face */}
    <div
      className={`absolute top-0 left-0 w-full h-4 rounded-t-sm bg-opacity-90`}
      style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
    />
  </motion.div>
);

const Pillar = ({ height, delay }) => (
  <motion.div
    className="absolute bottom-0 w-4 rounded-sm bg-white bg-opacity-20"
    style={{ height: `${height}px` }}
    variants={pillarVariants}
    animate="float"
    transition={{ delay }}
  />
);

const AnimatedBg = () => {
  // Create a grid of cubes with random colors and heights
  const gridSize = 10;
  const cubes = [];

  for (let i = 0; i < gridSize * gridSize; i++) {
    const color = cubeColors[Math.floor(Math.random() * cubeColors.length)];
    const height = 40 + Math.floor(Math.random() * 80); // 40 to 120 px height
    const delay = Math.random() * 2; // random animation delay

    cubes.push({ id: i, color, height, delay });
  }

  // Randomly add some pillars on top of some cubes
  const pillars = cubes
    .filter(() => Math.random() > 0.7)
    .map(({ id, delay }) => ({
      id,
      height: 60 + Math.random() * 100,
      delay,
    }));

  return (
    <div className="relative w-full h-screen bg-gray-900 flex justify-center items-center overflow-hidden">
      <div
        className="grid grid-cols-10 gap-2"
        style={{ perspective: "800px", transformStyle: "preserve-3d" }}
      >
        {cubes.map(({ id, color, height, delay }) => (
          <div key={id} className="relative flex justify-center items-end">
            <Cube color={color} height={height} delay={delay} />
            {pillars.find((p) => p.id === id) && (
              <Pillar
                height={pillars.find((p) => p.id === id).height}
                delay={pillars.find((p) => p.id === id).delay}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedBg;
