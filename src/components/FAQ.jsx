import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiHelpCircle, FiMessageSquare } from "react-icons/fi";

const faqs = [
  {
    q: "What does LedgerAI do?",
    a: "An AI-powered FP&A platform that transforms complex financial data into actionable insights with automated reporting, predictive forecasts, and AI-driven recommendations.",
  },
  {
    q: "How can LedgerAI help a finance team?",
    a: "Accelerates planning, improves accuracy, and enables real-time scenario modeling and collaboration across departments.",
  },
  {
    q: "What makes LedgerAI different from traditional BI tools?",
    a: "AI-driven forecasting, natural language querying, automated anomaly detection, and dynamic scenario modeling updated in real-time.",
  },
  {
    q: "Can LedgerAI handle multi-department planning?",
    a: "Yes. The platform integrates Finance, Sales, and Workforce planning by department, enabling connected insights and unified reporting across departments and business units.",
  },
  {
    q: "How does the AI feature work?",
    a: "LedgerAI AI automates data cleansing, identifies trends, predicts outcomes, flags anomalies, and provides actionable recommendations. It works continuously in the background to keep forecasts, budgets, and dashboards accurate and up to date.",
  },
  {
    q: "What is conversational AI in LedgerAI?",
    a: "Conversational AI allows users to ask questions in plain language and receive instant insights. This makes complex data accessible to non-analysts, helping teams make data-driven decisions faster.",
  },
  {
    q: "Can I model different business scenarios?",
    a: "Yes. The platform includes scenario and what-if modeling, allowing you to test assumptions, forecast outcomes, and evaluate strategic options before making decisions.",
  },
  {
    q: "Does LedgerAI provide real-time dashboards?",
    a: "Yes. Dashboards are updated in real time with KPIs, revenue, expenses, cash flow, and workforce metrics. Intelligent alerts highlight anomalies and trends automatically.",
  },
  {
    q: "Does LedgerAI include automated reporting?",
    a: "Absolutely. Reports and dashboards are automatically generated and can be scheduled or exported. This eliminates manual reporting and ensures leadership always has accurate, actionable data.",
  },
  {
    q: "Can the platform track KPIs and budgets?",
    a: "Yes. LedgerAI links budgets, KPIs, and performance metrics, enabling teams to track goals, align strategies, and monitor outcomes in real time.",
  },
  {
    q: "Is LedgerAI cloud-based?",
    a: "Yes, it's a fully cloud-based platform, accessible securely from anywhere with an internet connection.",
  },
  {
    q: "How secure is LedgerAI?",
    a: "LedgerAI uses enterprise-grade cloud security, including encryption, access controls, and compliance with industry standards to ensure your data is safe.",
  },
  {
    q: "Can LedgerAI integrate with existing ERP or CRM systems?",
    a: "Yes. The platform can integrate with common ERP, CRM, and HR systems, allowing seamless data import and consolidation.",
  },
  {
    q: "Can LedgerAI handle large datasets from multiple departments?",
    a: "Yes. The platform is built to consolidate and analyze large volumes of data across Finance, Sales, and Workforce. Its AI-powered engine ensures fast processing, accurate insights, and real-time reporting, even for complex organizations.",
  },
];

function FAQItem({ q, a, index, isOpen, onClick }) {
  return (
    <motion.div 
      className="border border-yellow-400/30 rounded-2xl overflow-hidden bg-blue-950/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 mb-4"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -4,
        scale: 1.02,
        borderColor: "rgba(250, 204, 21, 0.5)",
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.button 
        className="w-full flex items-center justify-between p-6 text-left bg-gradient-to-r from-blue-900/80 to-blue-950/80 hover:from-blue-800/80 hover:to-blue-900/80 transition-all duration-300 relative overflow-hidden"
        onClick={onClick}
        aria-expanded={isOpen}
        whileHover={{ 
          background: "linear-gradient(135deg, rgba(30, 58, 138, 0.8), rgba(23, 37, 84, 0.8))"
        }}
      >
        {/* Animated background on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-yellow-500/10"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        
        <span className="font-semibold text-white text-lg pr-6 relative z-10">{q}</span>
        <motion.div
          animate={{ 
            rotate: isOpen ? 180 : 0,
            scale: isOpen ? 1.1 : 1
          }}
          transition={{ 
            duration: 0.4,
            type: "spring",
            stiffness: 200
          }}
          className="flex-shrink-0 p-2 bg-yellow-400 rounded-full text-blue-950 relative z-10"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FiChevronDown className="text-xl font-bold" />
        </motion.div>
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ 
              height: 0,
              opacity: 0
            }}
            animate={{ 
              height: "auto",
              opacity: 1,
              transition: {
                height: { 
                  duration: 0.4,
                  ease: "easeOut"
                },
                opacity: { 
                  duration: 0.3,
                  delay: 0.1 
                }
              }
            }}
            exit={{ 
              height: 0,
              opacity: 0,
              transition: {
                height: { duration: 0.3 },
                opacity: { duration: 0.2 }
              }
            }}
            className="overflow-hidden"
          >
            <motion.div 
              className="p-6 text-yellow-100 bg-blue-900/30 border-t border-yellow-400/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <p className="leading-relaxed text-lg font-light">{a}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split FAQs into two columns
  const midPoint = Math.ceil(faqs.length / 2);
  const firstColumn = faqs.slice(0, midPoint);
  const secondColumn = faqs.slice(midPoint);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-32 -left-32 w-64 h-64 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.1, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
          className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-blue-900/30 to-blue-950/30 rounded-full blur-3xl"
        />
      </div>

      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.8,
          ease: "easeOut"
        }}
      >
        <motion.div
          className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl mb-6 shadow-2xl"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ 
            delay: 0.3, 
            duration: 0.8,
            type: "spring",
            stiffness: 100
          }}
          whileHover={{ 
            scale: 1.1,
            rotate: 5,
            transition: { duration: 0.3 }
          }}
        >
          <FiHelpCircle className="text-3xl text-blue-950 font-bold" />
        </motion.div>
        
        <motion.h2 
          className="text-5xl md:text-6xl font-black mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="text-blue-950">Frequently </span>
          <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent">
            Asked
          </span>
          <span className="text-blue-950"> Questions</span>
        </motion.h2>
        
        <motion.p 
          className="text-blue-950 text-xl max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          Everything you need to know about our AI-powered financial platform and solutions.
        </motion.p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column */}
        <motion.div 
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.9,
            ease: "easeOut"
          }}
        >
          <div className="space-y-4">
            {firstColumn.map((faq, index) => (
              <FAQItem 
                key={index} 
                q={faq.q} 
                a={faq.a} 
                index={index}
                isOpen={openIndex === index}
                onClick={() => handleItemClick(index)}
              />
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <motion.div 
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ 
            duration: 0.8, 
            delay: 1.1,
            ease: "easeOut"
          }}
        >
          <div className="space-y-4">
            {secondColumn.map((faq, index) => (
              <FAQItem 
                key={index + midPoint} 
                q={faq.q} 
                a={faq.a} 
                index={index + midPoint}
                isOpen={openIndex === index + midPoint}
                onClick={() => handleItemClick(index + midPoint)}
              />
            ))}
          </div>
        </motion.div>
      </div>

     
    </section>
  );
}