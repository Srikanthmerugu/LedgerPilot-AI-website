import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Assets
import dashboard from "../assets/Dashboard-images/dash-img.png";
import reports from "../assets/Dashboard-images/reports.png";
import forecasting from "../assets/Dashboard-images/forcasting.png";
import budgeting from "../assets/Dashboard-images/budjeting.png";
import performance from "../assets/Dashboard-images/performance.png";
import { useNavigate } from "react-router-dom";

const PRIMARY = "#2563eb";
const PRIMARY_SOFT = "#eff6ff";
const ACCENT = "#60a5fa";
const INK = "#0f172a";
const INK_SOFT = "#334155";

const tabs = [
  { key: "Dashboard", title: "Dashboard", icon: "📊", image: dashboard, tagline: "Real-time overview of your business." },
  { key: "Reporting", title: "Reporting", icon: "📈", image: reports, tagline: "Generate powerful reports instantly." },
  { key: "Forecasting", title: "Forecasting", icon: "🔮", image: forecasting, tagline: "See what's coming tomorrow." },
  { key: "Budgeting", title: "Budgeting", icon: "💰", image: budgeting, tagline: "Stay in control of expenses." },
  { key: "Performance", title: "Performance", icon: "🎯", image: performance, tagline: "Track key KPIs with ease." },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12
    }
  }
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, rotateY: -15 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      duration: 0.6
    }
  },
  exit: {
    opacity: 0,
    scale: 1.1,
    rotateY: 15,
    transition: {
      duration: 0.4
    }
  }
};

const tabHoverVariants = {
  rest: { scale: 1, y: 0 },
  hover: { 
    scale: 1.05, 
    y: -2,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 17
    }
  },
  tap: { scale: 0.95 }
};

const ctaVariants = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: {
      type: "spring",
      stiffness: 400,
      damping: 10
    }
  },
  tap: { scale: 0.95 }
};

const floatingAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [isHovering, setIsHovering] = useState(false);

  const navigate = useNavigate();

  const handleBookDemo = () => {
    navigate("/contact");
  };

  const activeTabData = tabs.find(tab => tab.key === activeTab);

  return (
    <motion.div 
      className="bg-gradient-to-b from-sky-900 via-sky-800 to-sky-900 font-sans min-h-screen"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div id="Dashboard" className="max-w-6xl py-8 mx-auto flex flex-col px-4">
        
        {/* Header Section */}
        <motion.div 
          className="text-center p-2   space-y-4 mb-2"
          variants={itemVariants}
        >
          <motion.h2 
            className="text-3xl md:text-4xl mb-0 text-white font-bold"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Dashboard Features
          </motion.h2>
          <motion.p 
            className="text-sky-100/80 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Discover the innovation that sets LedgerAI apart.
          </motion.p>
        </motion.div>

        {/* Main Content */}
        <div className="flex-grow flex flex-col">
          
          {/* Tabs */}
          <motion.div 
            className="flex  gap-2 justify-center flex-wrap"
            variants={containerVariants}
          >
            {tabs.map((tab, index) => (
              <motion.button
                key={tab.key}
                className={`relative flex items-center gap-2 py-1 px-6 rounded-xl font-medium transition-all duration-300 ${
                  activeTab === tab.key 
                    ? "text-white shadow-2xl" 
                    : "text-sky-800 bg-sky-100/90 border border-sky-200/50 backdrop-blur-sm"
                }`}
                style={activeTab === tab.key ? {
                  background: `linear-gradient(135deg, ${PRIMARY}, ${ACCENT})`,
                  boxShadow: "0px 8px 25px rgba(37, 99, 235, 0.4)"
                } : {}}
                onClick={() => setActiveTab(tab.key)}
                variants={tabHoverVariants}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                custom={index}
              >
                <motion.span 
                  className="text-lg"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  {tab.icon}
                </motion.span> 
                <span className="text-sm font-semibold">{tab.title}</span>
                
                {/* Active tab indicator */}
                {activeTab === tab.key && (
                  <motion.div 
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-white rounded-full"
                    layoutId="activeTab"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Content Area */}
          <div className="relative flex-grow rounded-2xl  ">
            
            {/* Animated Background Elements */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <motion.div 
                className="absolute top-10 left-10 w-20 h-20 bg-blue-400/10 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute bottom-10 right-10 w-16 h-16 bg-cyan-400/10 rounded-full blur-xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.4, 0.2, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </motion.div>

            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex rounded-2xl overflow-hidden items-center justify-center min-h-[200px] md:min-h-[450px]"
                  onHoverStart={() => setIsHovering(true)}
                  onHoverEnd={() => setIsHovering(false)}
                >
                  <motion.img
                    src={activeTabData.image}
                    alt={activeTabData.title}
                    className="w-full max-w-4xl rounded-2xl object-contain shadow-2xl"
                    whileHover={{ 
                      scale: isHovering ? 1.02 : 1,
                      transition: { duration: 0.3 }
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Enhanced Footer with CTA - Responsive Positioning */}
              {/* Mobile: Bottom of image | Desktop: Floating in corner */}
              <motion.div 
                className="md:absolute static mt-4 md:mt-0 flex gap-3 items-center justify-center flex-col md:right-6 md:bottom-6 w-full md:w-auto md:min-w-[300px] p-2 md:p-6 bg-sky-800/90 backdrop-blur-md rounded-2xl border border-sky-600/30 shadow-2xl"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <motion.p 
                  className="text-sky-50 text-center text-sm md:text-base font-medium leading-relaxed"
                  animate={floatingAnimation}
                >
                  {activeTabData.tagline}
                </motion.p>
                <motion.button
                  className="py-3 px-6 mt-2 rounded-xl font-semibold text-sm md:text-base relative overflow-hidden group w-full max-w-[200px]"
                  style={{ 
                    background: `linear-gradient(135deg, ${PRIMARY}, ${ACCENT})`,
                    color: "white"
                  }}
                  onClick={handleBookDemo}
                  variants={ctaVariants}
                  initial="rest"
                  whileHover="hover"
                  whileTap="tap"
                >
                  {/* Button shine effect */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform translate-x-[-100%]"
                    whileHover={{ translateX: "200%" }}
                    transition={{ duration: 0.8 }}
                  />
                  
                  <motion.span 
                    className="relative flex items-center gap-2 justify-center"
                    whileHover={{ x: 2 }}
                  >
                    Learn More 
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.span>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;