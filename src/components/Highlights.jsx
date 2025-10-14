import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiTrendingUp,
  FiUsers,
  FiGitBranch,
  FiFile,
  FiCloud,
  FiCpu,
  FiStar,
  FiZap,
} from "react-icons/fi";
// import heroImg from "../assets/Dashboard-images/ai-center.jpg";
import heroImg from "../assets/Dashboard-images/highlightRobo.jpeg";

const Highlights = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <FiTrendingUp />,
      title: "AI Forecasting",
      description: "Predict market trends with 95% accuracy using our advanced neural networks",
      gradient: "from-emerald-400 to-cyan-400",
      bgGradient: "from-emerald-500/20 to-cyan-500/20",
      stats: "95% Accuracy",
      delay: 0.1
    },
    {
      icon: <FiUsers />,
      title: "Team Collaboration",
      description: "Real-time synchronization with your entire team across all devices",
      gradient: "from-blue-400 to-purple-400",
      bgGradient: "from-blue-500/20 to-purple-500/20",
      stats: "50% Faster",
      delay: 0.2
    },
    {
      icon: <FiGitBranch />,
      title: "Scenario Modeling",
      description: "Run unlimited what-if scenarios with instant computational results",
      gradient: "from-violet-400 to-fuchsia-400",
      bgGradient: "from-violet-500/20 to-fuchsia-500/20",
      stats: "Unlimited Scenarios",
      delay: 0.3
    },
    {
      icon: <FiFile />,
      title: "Smart Integration",
      description: "Seamless integration with your existing tools and workflows",
      gradient: "from-orange-400 to-red-400",
      bgGradient: "from-orange-500/20 to-red-500/20",
      stats: "Zero Downtime",
      delay: 0.4
    },
    {
      icon: <FiCloud />,
      title: "Cloud Security",
      description: "Military-grade encryption with 99.9% uptime guarantee",
      gradient: "from-sky-400 to-blue-400",
      bgGradient: "from-sky-500/20 to-blue-500/20",
      stats: "99.9% Uptime",
      delay: 0.5
    },
    {
      icon: <FiCpu />,
      title: "Deep Analytics",
      description: "Advanced machine learning models that learn from your data patterns",
      gradient: "from-teal-400 to-green-400",
      bgGradient: "from-teal-500/20 to-green-500/20",
      stats: "ML Powered",
      delay: 0.6
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0,
      y: 60,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [-20, 20, -20],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Cosmic Background */}
      <div className="absolute inset-0">
        {/* Stars */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
        
        {/* Floating Planets */}
        <motion.div
          className="absolute top-1/4 -left-20 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
          variants={floatingVariants}
          initial="initial"
          animate="animate"
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 2 }}
        />
        
        {/* Nebula Effects */}
        <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-b from-purple-600/10 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-72 bg-gradient-to-t from-cyan-600/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl mb-8"
          >
            <FiZap className="text-cyan-400 animate-pulse" />
            <span className="text-sm font-medium text-cyan-200">Next Generation AI Platform</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-6xl md:text-7xl font-black mb-6"
          >
            <span className="bg-gradient-to-r from-white via-cyan-100 to-white bg-clip-text text-transparent">
               Powerful
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Features
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
Discover how our platform empowers your business with intelligent,
            secure, and collaborative tools.          </motion.p>
        </motion.div>













        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Interactive Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 400 }
                }}
                onMouseEnter={() => setActiveFeature(index)}
                className={`group relative p-8 rounded-3xl cursor-pointer transition-all duration-500 ${
                  activeFeature === index 
                    ? 'bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl' 
                    : 'bg-white/5 backdrop-blur-sm border border-white/10 shadow-lg hover:shadow-xl'
                }`}
              >
                {/* Animated Background Glow */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                
                {/* Connection Line */}
                {index < features.length - 1 && (
                  <div className="absolute -bottom-6 left-1/2 w-0.5 h-6 bg-gradient-to-b from-cyan-400/50 to-transparent transform -translate-x-1/2" />
                )}

                <div className="flex items-start gap-6">
                  {/* Animated Icon */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5 
                    }}
                    className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center text-white shadow-2xl relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="text-2xl relative z-10">{feature.icon}</span>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                        {feature.title}
                      </h3>
                      <span className="px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-sm font-medium border border-cyan-400/30">
                        {feature.stats}
                      </span>
                    </div>
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Floating Particles */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping" />
              </motion.div>
            ))}
          </motion.div>

          {/* Right - Cosmic Showcase */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="relative"
            >
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src={heroImg}
                  alt="Cosmic AI Dashboard"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Cosmic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-purple-900/20" />
                
                {/* Floating Elements */}
                <AnimatePresence>
                  {activeFeature !== null && (
                    <motion.div
                      key={activeFeature}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      className={`absolute top-8 right-8 px-6 py-3 rounded-2xl bg-gradient-to-r ${features[activeFeature].gradient} text-white font-bold shadow-2xl backdrop-blur-sm`}
                    >
                      {features[activeFeature].stats}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 rounded-full blur-2xl"
                />
              </div>

              {/* Orbiting Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -top-8 -right-8 w-24 h-24 border-2 border-cyan-400/30 rounded-full"
              >
                <div className="absolute top-0 left-1/2 w-3 h-3 bg-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
              </motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-8 -left-8 w-32 h-32 border-2 border-purple-400/30 rounded-full"
              >
                <div className="absolute bottom-0 right-1/2 w-4 h-4 bg-purple-400 rounded-full transform translate-x-1/2 translate-y-1/2" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center mt-20"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" 
            }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold text-lg shadow-2xl backdrop-blur-sm border border-white/20 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative z-10">Launch Cosmic Experience</span>
          </motion.button>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="text-gray-400 mt-6 flex items-center justify-center gap-2"
          >
            <FiStar className="text-cyan-400" />
            Trusted by 10,000+ cosmic businesses
            <FiStar className="text-purple-400" />
          </motion.p>
        </motion.div> */}
      </div>
    </section>
  );
};

export default Highlights;