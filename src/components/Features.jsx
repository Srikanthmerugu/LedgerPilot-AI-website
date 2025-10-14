import React from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiTrendingUp, FiUsers, FiDollarSign, FiFileText, FiTarget } from 'react-icons/fi';

const Features = () => {
  const features = [
    {
      id: 1,
      title: "Dashboard",
      description: "Real-time dashboards with anomaly detection and predictive insights—so you see issues before they happen and act with confidence.",
      icon: <FiBarChart2 className="text-2xl" />,
      color: "from-blue-500 to-cyan-500",
      gradient: "bg-gradient-to-br from-blue-500 to-cyan-500",
      delay: 0.1
    },
    {
      id: 2,
      title: "Intelligent Forecasting",
      description: "AI-powered forecasting that looks beyond the numbers. Anticipate revenue and cash flow with confidence, explore what-if scenarios, and prepare your business for every outcome.",
      icon: <FiTrendingUp className="text-2xl" />,
      color: "from-violet-500 to-purple-500",
      gradient: "bg-gradient-to-br from-violet-500 to-purple-500",
      delay: 0.2
    },
    {
      id: 3,
      title: "Virtual CFO",
      description: "Your AI-powered Virtual CFO—delivering instant financial guidance through natural language Q&A. Get clear, strategic insights on demand, so you can make smarter decisions without waiting for reports.",
      icon: <FiUsers className="text-2xl" />,
      color: "from-fuchsia-500 to-pink-500",
      gradient: "bg-gradient-to-br from-fuchsia-500 to-pink-500",
      delay: 0.3
    },
    {
      id: 4,
      title: "Expense Optimization",
      description: "Turn expense management into a strategic advantage. LedgerAI uncovers hidden savings, streamlines costs, and ensures every dollar supports growth.",
      icon: <FiDollarSign className="text-2xl" />,
      color: "from-amber-500 to-orange-500",
      gradient: "bg-gradient-to-br from-amber-500 to-orange-500",
      delay: 0.4
    },
    {
      id: 5,
      title: "Automated Reporting",
      description: "Generate accurate reports instantly—without manual effort. LedgerAI delivers real-time insights across finance, sales, and workforce so leaders always have the numbers they need.",
      icon: <FiFileText className="text-2xl" />,
      color: "from-emerald-500 to-teal-500",
      gradient: "bg-gradient-to-br from-emerald-500 to-teal-500",
      delay: 0.5
    },
    {
      id: 6,
      title: "Budgeting & Performance",
      description: "Align budgets, KPIs, and business goals in one platform. Track performance in real time, adjust plans proactively, and ensure every department is driving measurable results.",
      icon: <FiTarget className="text-2xl" />,
      color: "from-rose-500 to-red-500",
      gradient: "bg-gradient-to-br from-rose-500 to-red-500",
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

  const iconVariants = {
    hidden: { 
      scale: 0,
      rotate: -180 
    },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        delay: 0.2
      }
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        type: "spring",
        stiffness: 400
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: 0.3,
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mb-4"
          >
            <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-pulse"></div>
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-4">
            LedgerAI Platform
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
          >
            Transform your financial planning and analysis with AI-powered insights and intelligent forecasting
          </motion.p>
        </motion.div>

        {/* Modern Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* Background Elements */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-cyan-200/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="group relative"
              >
                {/* Main Content Container */}
                <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 border border-white/80 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  
                  {/* Animated Gradient Border */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  {/* Floating Background Shape */}
                  <div className={`absolute -right-10 -top-10 w-32 h-32 ${feature.gradient} rounded-full opacity-0 group-hover:opacity-10 blur-xl transition-all duration-700 group-hover:scale-150`}></div>
                  
                  <div className="relative z-10 flex items-start space-x-6">
                    {/* Animated Icon Container */}
                    <motion.div
                      variants={iconVariants}
                      whileHover="hover"
                      className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} shadow-lg group-hover:shadow-xl transition-shadow duration-300 flex items-center justify-center`}
                    >
                      <div className="text-white">
                        {feature.icon}
                      </div>
                    </motion.div>

                    {/* Text Content */}
                    <motion.div 
                      variants={textVariants}
                      className="flex-1"
                    >
                      <motion.h3 
                        className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-3 group-hover:from-slate-900 group-hover:to-slate-700 transition-all duration-300"
                        whileHover={{ x: 5 }}
                      >
                        {feature.title}
                      </motion.h3>
                      <motion.p 
                        className="text-slate-600 leading-relaxed text-lg"
                        whileHover={{ x: 2 }}
                      >
                        {feature.description}
                      </motion.p>
                    </motion.div>
                  </div>

                  {/* Connection Line for Visual Flow */}
                  {index < features.length - 2 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      whileInView={{ opacity: 1, scaleX: 1 }}
                      transition={{ delay: 0.8, duration: 1 }}
                      className="hidden lg:block absolute -bottom-4 left-1/2 w-1 h-8 bg-gradient-to-b from-blue-200 to-cyan-200 transform -translate-x-1/2"
                    />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/80 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            <span className="text-slate-700 font-semibold text-lg">
              Discover More Features
            </span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
            />
          </motion.div>
        </motion.div> */}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        .floating-shape {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Features;