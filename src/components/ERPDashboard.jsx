import React, { useEffect, useRef } from "react";
import { ArcherContainer, ArcherElement } from "react-archer";
import { motion } from "framer-motion";
import {
  FaExchangeAlt,
  FaDatabase,
  FaBrain,
  FaProjectDiagram,
  FaServer,
  FaUsers,
  FaFileAlt,
  FaLayerGroup,
  FaFileCsv,
  FaChartBar,
  FaChartLine,
  FaMoneyBill,
  FaLightbulb,
} from "react-icons/fa";

const architectureItems = [
  {
    icon: FaExchangeAlt,
    title: "ELT / ETL Engine",
    color: "from-yellow-400 to-yellow-500",
    iconBg: "bg-yellow-400",
  },
  {
    icon: FaLayerGroup,
    title: "Data Transformation",
    color: "from-blue-950 to-blue-800",
    iconBg: "bg-blue-950",
  },
  {
    icon: FaDatabase,
    title: "Data Modeling",
    color: "from-green-700 to-green-600",
    iconBg: "bg-green-700",
  },
  {
    icon: FaBrain,
    title: "AI & ML Layer",
    color: "from-yellow-400 to-yellow-500",
    iconBg: "bg-yellow-400",
  },
];

const leftSideItems = [
  {
    title: "ERP Systems",
    desc: "Oracle, SAP, NetSuite etc.",
    icon: FaServer,
    iconBg: "bg-blue-950",
  },
  {
    title: "CRM Systems",
    desc: "Salesforce, Zoho, Hubspot etc.",
    icon: FaUsers,
    iconBg: "bg-yellow-400",
  },
  {
    title: "HRIS Systems",
    desc: "Workday, ADP, BambooHR etc.",
    icon: FaFileAlt,
    iconBg: "bg-green-700",
  },
  {
    title: "Data Warehouses / Data Lakes",
    desc: "Snowflake, Redshift etc.",
    icon: FaDatabase,
    iconBg: "bg-blue-950",
  },
  {
    title: "Project Management Tools",
    desc: "Asana, Jira, MS Projects etc.",
    icon: FaProjectDiagram,
    iconBg: "bg-yellow-400",
  },
  {
    title: "Spreadsheets / Legacy Systems",
    desc: "Excel, CSV, Legacy DBs",
    icon: FaFileCsv,
    iconBg: "bg-green-700",
  },
];

const rightSideItems = [
  {
    title: "Dashboards & Visualizations",
    desc: "Charts, Reports, Analytics",
    icon: FaChartBar,
    iconBg: "bg-yellow-400",
  },
  {
    title: "Standard & Custom Reports",
    desc: "P&L, BalanceSheet, Cashflow, Ad-hoc, Consolidated Reports",
    icon: FaFileAlt,
    iconBg: "bg-blue-950",
  },
  {
    title: "Forecasts & Planning",
    desc: "Revenue Forecasting, Workforce Planning, Scenario Modeling, AI-driven forecasts",
    icon: FaChartLine,
    iconBg: "bg-green-700",
  },
  {
    title: "Budgeting & Planning Modules",
    desc: "OPEX/CAPEX, Headcount, Department-level Budgets",
    icon: FaMoneyBill,
    iconBg: "bg-yellow-400",
  },
  {
    title: "Advanced Insights Powered by AI",
    desc: "Actionable Insights for Revenue, Cash, Expenses, Board-ready Insights",
    icon: FaLightbulb,
    iconBg: "bg-blue-950",
  },
];

const MovingDot = ({ delay = 0, direction = "right" }) => {
  return (
    <motion.div
      className="absolute w-3 h-3 bg-yellow-400 rounded-full shadow-lg z-20"
      initial={{ 
        x: direction === "right" ? -20 : 20, 
        y: -2,
        opacity: 0 
      }}
      animate={{ 
        x: direction === "right" ? "100%" : "-100%",
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatDelay: 1,
        ease: "linear"
      }}
    />
  );
};

const ArchitectureFlow = () => {
  const containerRef = useRef(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, type: "spring", stiffness: 100 },
    }),
  };

  return (
    <div className="bg-indigo-50 min-h-screen py-12">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-6 leading-tight">
            AI-Powered FP&A Platform for{" "}
            <span className="bg-gradient-to-r font-3xl text-4xl from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              Connected, Confident Planning
            </span>
          </h1>
          <p className="text-lg text-blue-950/80 max-w-3xl mx-auto leading-relaxed">
            LedgerAI unifies planning across Finance, Sales, and Workforce in one 
            AI-powered platform. By automating data cleansing, modeling, and governance, 
            it delivers accurate forecasts, budgets, and dashboards.
          </p>
        </motion.div>
      </div>

      {/* Large Screen Flow */}
      <div className="hidden md:block w-full min-h-screen bg-indigo-50 flex items-center justify-center px-8">
        <ArcherContainer 
          strokeColor="#060971" 
          strokeWidth={2} 
          endMarker={true}
          className="relative"
        >
          <div className="grid grid-cols-3 gap-32 items-center relative">
            
            {/* Animated Moving Dots */}
            {leftSideItems.map((_, i) => (
              <motion.div
                key={`left-dot-${i}`}
                className="absolute left-0"
                style={{ top: `${15 + i * 14}%` }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 + i * 0.2 }}
              >
                {/* <MovingDot delay={i * 0.3} direction="right" /> */}
              </motion.div>
            ))}

            {rightSideItems.map((_, i) => (
              <motion.div
                key={`right-dot-${i}`}
                className="absolute"
                style={{ top: `${15 + i * 18}%`, left: '50%' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 + i * 0.2 }}
              >
                {/* <MovingDot delay={1 + i * 0.3} direction="right" /> */}
              </motion.div>
            ))}

            {/* Left Column - Data Sources */}
            <div className="flex flex-col gap-4">
              {leftSideItems.map((item, i) => (
                <ArcherElement
                  key={i}
                  id={`left-${i}`}
                  relations={[
                    {
                      targetId: "center",
                      targetAnchor: "left",
                      sourceAnchor: "right",
                      style: { strokeDasharray: "5,5" },
                    },
                  ]}
                >
                  <motion.div
                    variants={itemVariants}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      borderColor: "#fcdb32"
                    }}
                    className="p-4 bg-white rounded-xl shadow-sm border border-blue-950/10 hover:shadow-md transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.iconBg} text-white group-hover:scale-110 transition-transform duration-200 shadow-sm`}>
                        <item.icon className="text-lg" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-blue-950 text-sm mb-1">
                          {item.title}
                        </h3>
                        <p className="text-blue-950/60 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}
            </div>

            {/* Center Column - LedgerAI Platform */}
            <ArcherElement
              id="center"
              relations={[
                ...rightSideItems.map((_, i) => ({
                  targetId: `right-${i}`,
                  targetAnchor: "left",
                  sourceAnchor: "right",
                  style: { strokeDasharray: "5,5" },
                })),
              ]}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 border-2 border-yellow-400/30 rounded-2xl shadow-lg w-64 text-center bg-white relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 to-white -z-10" />
                
                <motion.h2 
                  className="text-xl font-bold mb-4 text-blue-950"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  LedgerAI
                </motion.h2>
                
                <div className="grid grid-cols-2 gap-3">
                  {architectureItems.map((item, index) => (
                    <motion.div
                      key={index}
                      custom={index}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover={{ 
                        scale: 1.05,
                        rotate: 1 
                      }}
                      className={`p-3 rounded-lg shadow-sm bg-gradient-to-br ${item.color} text-white flex flex-col items-center justify-center min-h-[80px] group cursor-pointer`}
                    >
                      <div className={`p-2 rounded-md ${item.iconBg} mb-2 group-hover:scale-110 transition-transform duration-200 shadow-sm`}>
                        <item.icon className="text-base text-white" />
                      </div>
                      <h3 className="text-xs font-semibold text-center leading-tight">
                        {item.title}
                      </h3>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </ArcherElement>

            {/* Right Column - Outputs */}
            <div className="flex flex-col gap-4">
              {rightSideItems.map((item, i) => (
                <ArcherElement key={i} id={`right-${i}`}>
                  <motion.div
                    variants={itemVariants}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ 
                      scale: 1.02, 
                      y: -2,
                      borderColor: "#04952f"
                    }}
                    className="p-4 bg-white rounded-xl shadow-sm border border-blue-950/10 hover:shadow-md transition-all duration-300 group relative overflow-hidden"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.iconBg} text-white group-hover:scale-110 transition-transform duration-200 shadow-sm`}>
                        <item.icon className="text-lg" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-blue-950 text-sm mb-1">
                          {item.title}
                        </h3>
                        <p className="text-blue-950/60 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}
            </div>
          </div>
        </ArcherContainer>
      </div>

      {/* Mobile View */}
      <div className="md:hidden w-full min-h-screen bg-indigo-50 flex items-center justify-center px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6 w-full max-w-sm"
        >
          {/* Input Sources */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-2"
          >
            <h3 className="text-base font-semibold text-blue-950 mb-1">Data Sources</h3>
            <div className="w-16 h-1 bg-yellow-400 mx-auto rounded-full" />
          </motion.div>

          <div className="flex flex-col gap-3">
            {leftSideItems.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                custom={i}
                whileHover={{ scale: 1.02 }}
                className="p-3 bg-white rounded-lg shadow-sm border border-blue-950/10"
              >
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-md ${item.iconBg} text-white`}>
                    <item.icon className="text-sm" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-blue-950 text-sm">{item.title}</h3>
                    <p className="text-blue-950/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Arrow with moving dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex justify-center py-2 relative h-8"
          >
            <div className="w-0.5 h-full bg-yellow-400 relative overflow-hidden">
              <motion.div
                className="absolute w-2 h-2 bg-yellow-400 rounded-full -left-1"
                animate={{ y: [0, 24, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>

          {/* LedgerAI Platform */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
            className="p-4 border-2 border-yellow-400/30 rounded-xl shadow-md bg-white text-center"
          >
            <h2 className="text-lg font-bold mb-3 text-blue-950">LedgerAI</h2>
            <div className="grid grid-cols-2 gap-2">
              {architectureItems.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className={`p-2 rounded-md bg-gradient-to-br ${item.color} text-white flex flex-col items-center`}
                >
                  <div className={`p-1.5 rounded-sm ${item.iconBg} mb-1`}>
                    <item.icon className="text-sm text-white" />
                  </div>
                  <h3 className="text-xs font-semibold text-center">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Arrow with moving dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex justify-center py-2 relative h-8"
          >
            <div className="w-0.5 h-full bg-green-700 relative overflow-hidden">
              <motion.div
                className="absolute w-2 h-2 bg-green-700 rounded-full -left-1"
                animate={{ y: [0, 24, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
            </div>
          </motion.div>

          {/* Outputs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="text-center mb-2"
          >
            <h3 className="text-base font-semibold text-blue-950 mb-1">AI-Powered Outputs</h3>
            <div className="w-16 h-1 bg-green-700 mx-auto rounded-full" />
          </motion.div>

          <div className="flex flex-col gap-3">
            {rightSideItems.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                custom={i}
                whileHover={{ scale: 1.02 }}
                className="p-3 bg-white rounded-lg shadow-sm border border-blue-950/10"
              >
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-md ${item.iconBg} text-white`}>
                    <item.icon className="text-sm" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-blue-950 text-sm">{item.title}</h3>
                    <p className="text-blue-950/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ArchitectureFlow;