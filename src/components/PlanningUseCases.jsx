import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiUsers, 
  FiTrendingUp, 
  FiPieChart, 
  FiSettings, 
  FiArrowUp, 
  FiArrowDown,
  FiChevronRight
} from "react-icons/fi";

const PlanningUseCases = () => {
  const [activeTabKey, setActiveTabKey] = useState("hr");
  
  const planningTabs = [
    {
      key: "hr",
      title: "HR Planning",
      icon: <FiUsers className="text-2xl" />,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      blurb: "Optimize workforce management with real-time hiring forecasts, employee retention metrics, and flexible headcount planning.",
      metrics: [
        { label: "Hiring Forecast Accuracy", value: "92%", trend: "up" },
        { label: "Employee Retention", value: "87%", trend: "up" },
        { label: "Training Completion", value: "78%", trend: "up" },
      ],
    },
    {
      key: "sales",
      title: "Sales Planning",
      icon: <FiPieChart className="text-2xl" />,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80",
      blurb: "Drive revenue growth by aligning sales targets with market trends, pipeline health, and territory management insights.",
      metrics: [
        { label: "Pipeline Value", value: "$4.2M", trend: "up" },
        { label: "Conversion Rate", value: "34%", trend: "up" },
        { label: "Quota Attainment", value: "89%", trend: "up" },
      ],
    },
    {
      key: "operations",
      title: "Operations Planning",
      icon: <FiSettings className="text-2xl" />,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      blurb: "Streamline supply chain and resource allocation through interactive dashboards and predictive operational metrics.",
      metrics: [
        { label: "Resource Utilization", value: "84%", trend: "up" },
        { label: "On-time Delivery", value: "96%", trend: "up" },
        { label: "Cost Reduction", value: "18%", trend: "up" },
      ],
    },
  ];

  const activeTab = planningTabs.find((tab) => tab.key === activeTabKey);

  const MetricCard = ({ label, value, trend }) => (
    <motion.div
      className="p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-sky-200 shadow-sm text-center flex flex-col justify-center cursor-default min-h-[130px] select-none"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, boxShadow: "0 15px 30px rgba(14, 165, 233, 0.15)" }}
    >
      <div className="font-bold text-2xl mb-2 text-sky-700 tracking-wide">
        {value}
      </div>
      <div className="text-slate-600 text-sm mb-3 font-semibold">
        {label}
      </div>
      <div className={`text-sm font-semibold flex items-center justify-center ${trend === "up" ? "text-emerald-500" : "text-rose-500"}`}>
        {trend === "up" ? (
          <FiArrowUp className="mr-1" />
        ) : (
          <FiArrowDown className="mr-1" />
        )}
        {trend === "up" ? "Improving" : "Needs attention"}
      </div>
    </motion.div>
  );

  const LoadingBar = () => (
    <div
      className="relative h-1.5 w-full bg-sky-100 rounded-full overflow-hidden mt-4"
      aria-label="Loading indicators animation"
    >
      <motion.div
        className="h-1.5 w-full bg-gradient-to-r from-sky-400 to-sky-600 rounded-full absolute left-0 top-0"
        animate={{ x: ["-30%", "100%"] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
      />
    </div>
  );

  const animationVariants = {
    initial: { opacity: 0, x: 50, scale: 0.98 },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      x: -50,
      scale: 0.98,
      transition: { duration: 0.4, ease: "easeIn" },
    },
  };

  const contentVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: 0.2 },
    },
    exit: {
      opacity: 0,
      y: 20,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className="py-12 bg-gradient-to-br from-sky-50 via-sky-100 to-sky-50 relative overflow-hidden min-h-screen">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <div
          className="absolute"
          style={{
            top: "10%",
            left: "5%",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(14, 165, 233, 0.08) 0%, transparent 72%)",
          }}
        ></div>
        <div
          className="absolute"
          style={{
            bottom: "15%",
            right: "5%",
            width: "180px",
            height: "180px",
            background: "radial-gradient(circle, rgba(56, 189, 248, 0.06) 0%, transparent 67%)",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Title and subtitle */}
        <motion.h2
          className="font-bold text-center mb-2 text-4xl md:text-5xl bg-gradient-to-r from-sky-900 to-sky-700 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Flexible Planning Across Departments
        </motion.h2>
        <motion.p
          className="text-center text-slate-600 text-lg mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Tailored solutions for every department's unique planning needs
        </motion.p>

        {/* Tabs */}
        <div className="flex justify-center flex-wrap gap-3 mb-8">
          {planningTabs.map(({ key, title, icon }) => (
            <motion.button
              key={key}
              className={`rounded-full px-5 py-3 font-semibold flex items-center transition-all min-w-[140px] justify-center ${
                activeTabKey === key
                  ? "bg-gradient-to-r from-sky-600 to-sky-400 text-white shadow-lg"
                  : "bg-white text-sky-700 border border-sky-200"
              }`}
              onClick={() => setActiveTabKey(key)}
              whileHover={{
                scale: 1.05,
                backgroundColor: activeTabKey === key ? "" : "#e0f2fe",
              }}
              whileTap={{ scale: 0.97 }}
              aria-pressed={activeTabKey === key}
            >
              <span className="mr-2">{icon}</span>
              {title}
            </motion.button>
          ))}
        </div>

        {/* Content */}
        <div className="flex flex-col lg:flex-row items-stretch gap-8">
          {/* Image */}
          <div className="w-full lg:w-8/12 flex items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab.key}
                variants={animationVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="relative w-full rounded-2xl shadow-xl overflow-hidden max-h-[430px]"
              >
                <img
                  src={activeTab.image}
                  alt={`${activeTab.title} Screenshot`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute top-0 left-0 w-full h-full"
                  style={{
                    background:
                      "linear-gradient(30deg, rgba(14, 165, 233, 0.1), transparent 80%)",
                  }}
                  aria-hidden="true"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Details */}
          <div className="w-full lg:w-4/12 flex flex-col justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab.key}
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.5 }}
                className="p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-xl"
              >
                <h3 className="font-bold flex items-center mb-4 text-sky-700 text-2xl">
                  <span className="mr-3 text-3xl">{activeTab.icon}</span> {activeTab.title}
                </h3>
                <p className="mb-4 text-slate-700 text-lg leading-relaxed font-medium">
                  {activeTab.blurb}
                </p>

                <LoadingBar />

                <h5 className="font-semibold mt-6 mb-3 text-slate-600">
                  Performance Metrics
                </h5>
                <div className="grid grid-cols-1 gap-4">
                  {activeTab.metrics.map(({ label, value, trend }, idx) => (
                    <div key={idx}>
                      <MetricCard label={label} value={value} trend={trend} />
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ 
                    scale: 1.04, 
                    boxShadow: "0 8px 25px rgba(14, 165, 233, 0.2)" 
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-full mt-6 px-6 py-3 font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-400 border-none text-lg flex items-center justify-center w-full"
                  aria-label={`Explore ${activeTab.title}`}
                >
                  Explore {activeTab.title}
                  <FiChevronRight className="ml-2" />
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanningUseCases;