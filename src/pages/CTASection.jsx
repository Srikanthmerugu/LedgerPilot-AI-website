import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiStar, FiUsers, FiTrendingUp } from "react-icons/fi";

const CTASection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    { metric: "10K+", label: "Active Users" },
    { metric: "98%", label: "Accuracy Rate" },
    { metric: "24/7", label: "Support" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const floatingStars = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <div className="relative py-20 px-4 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-20 -left-20 w-60 h-60 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.2, 0.4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-r from-blue-700/20 to-blue-800/20 rounded-full blur-3xl"
        />
        
        {/* Floating Stars */}
        {floatingStars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            style={{
              left: `${star.left}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Main CTA Container */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-6xl mx-auto"
      >
        <div className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 rounded-3xl p-12 shadow-2xl overflow-hidden border border-yellow-400/20">
          
          {/* Animated Grid Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:10px_10px]" />
          </div>

          {/* Shimmer Effect */}
          <motion.div
            animate={{
              x: ['-100%', '200%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent skew-x-12 -z-5"
          />

          <div className="relative z-10 text-center">
            {/* Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-yellow-400/30 mb-8"
            >
              <FiStar className="text-yellow-400 animate-pulse" />
              <span className="text-sm font-semibold text-white">
                Trusted by Finance Leaders
              </span>
              <FiStar className="text-yellow-400 animate-pulse" />
            </motion.div>

            {/* Main Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              Ready to Transform Your
              <motion.span
                animate={{ 
                  backgroundPosition: ['0%', '100%', '0%'] 
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "easeInOut" 
                }}
                className="block bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent bg-[length:200%_auto] mt-2"
              >
                Financial Future?
              </motion.span>
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Join thousands of finance professionals who use LedgerAI to make 
              smarter decisions faster and drive business growth with AI-powered insights.
            </motion.p>

            {/* Stats Carousel */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex justify-center items-center gap-8 mb-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-yellow-400 mb-2">
                    {testimonials[currentTestimonial].metric}
                  </div>
                  <div className="text-blue-200 text-sm font-medium">
                    {testimonials[currentTestimonial].label}
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* CTA Button */}
            <motion.button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onClick={() => window.location.href = '/contact'}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(250, 204, 21, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="relative bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-950 font-bold text-lg py-5 px-12 rounded-2xl shadow-2xl overflow-hidden group"
            >
              {/* Button Shine Effect */}
              <motion.div
                animate={isHovered ? { x: ['0%', '200%'] } : { x: '0%' }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 -translate-x-full"
              />
              
              {/* Button Content */}
              <div className="relative z-10 flex items-center justify-center gap-3">
                <span className="text-lg">Get Started Today</span>
                <motion.div
                  animate={isHovered ? { x: 5 } : { x: 0 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <FiArrowRight className="text-xl" />
                </motion.div>
              </div>

              {/* Pulsing Ring Effect */}
              {/* <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 border-2 border-yellow-300/50 rounded-2xl"
              /> */}
            </motion.button>

            {/* Trust Indicator */}
            {/* <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center gap-4 mt-8 text-blue-200"
            >
              <FiUsers className="text-lg text-yellow-400" />
              <span className="text-sm">Join 10,000+ finance professionals worldwide</span>
              <FiTrendingUp className="text-lg text-yellow-400" />
            </motion.div> */}
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-8 right-12 w-6 h-6 bg-yellow-400 rounded-full opacity-60"
          />
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, -5, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            className="absolute bottom-12 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-60"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default CTASection;