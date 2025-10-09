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
      className="border border-sky-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300 mb-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -2 }}
    >
      <button 
        className="w-full flex items-center justify-between p-4 text-left bg-gradient-to-r from-sky-50 to-blue-50 hover:from-sky-100 hover:to-blue-100 transition-all duration-300"
        onClick={onClick}
        aria-expanded={isOpen}
      >
        <span className="font-medium text-sky-900 text-base pr-4">{q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 p-1 bg-sky-100 rounded-full text-sky-600"
        >
          <FiChevronDown className="text-lg" />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: "auto", 
              opacity: 1,
              transition: {
                height: { duration: 0.3 },
                opacity: { duration: 0.2, delay: 0.1 }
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
            <div className="p-4 text-sky-700 bg-white border-t border-sky-100">
              <p className="leading-relaxed text-sm">{a}</p>
            </div>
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
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-50 to-white">
      <motion.div 
        className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center justify-center w-14 h-14 bg-sky-100 rounded-full mb-1"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <FiHelpCircle className="text-2xl text-sky-600" />
        </motion.div>
        <h2 className="text-3xl font-bold text-sky-900 mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-sky-600 text-base max-w-2xl mx-auto">
          Everything you need to know about our platform and solutions.
        </p>
      </motion.div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column */}
        <motion.div 
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="grid gap-1">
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
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="grid gap-1">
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

      {/* CTA Section */}
      {/* <motion.div 
        className="text-center mt-10 p-6 bg-white rounded-xl border border-sky-200 shadow-sm max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="w-14 h-14 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiMessageSquare className="text-2xl text-white" />
        </div>
        <h3 className="text-xl font-semibold text-sky-900 mb-2">
          Still have questions?
        </h3>
        <p className="text-sky-600 mb-4 text-sm">
          Our support team is ready to answer any questions you might have about our platform.
        </p>
        <button className="bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg">
          Contact Support
        </button>
      </motion.div> */}
    </section>
  );
}