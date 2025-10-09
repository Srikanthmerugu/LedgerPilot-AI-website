import React from "react";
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
import { PiArrowFatLinesDownFill } from "react-icons/pi";

const architectureItems = [
  {
    icon: FaExchangeAlt,
    title: "ELT / ETL Engine",
    color: "from-sky-400 to-sky-800",
    iconBg: "bg-sky-500",
  },
  {
    icon: FaLayerGroup,
    title: "Data Transformation",
    color: "from-sky-400 to-sky-800",
    iconBg: "bg-sky-500",
  },
  {
    icon: FaDatabase,
    title: "Data Modeling",
    color: "from-sky-400 to-sky-800",
    iconBg: "bg-sky-500",
  },
  {
    icon: FaBrain,
    title: "AI & ML Layer",
    color: "from-sky-400 to-sky-800",
    iconBg: "bg-sky-500",
  },
];

const leftSideItems = [
  {
    title: "ERP Systems",
    desc: "Oracle, SAP, NetSuite etc.",
    icon: FaServer,
    iconBg: "bg-indigo-400",
  },
  {
    title: "CRM Systems",
    desc: "Salesforce, Zoho, Hubspot etc.",
    icon: FaUsers,
    iconBg: "bg-sky-400",
  },
  {
    title: "HRIS Systems",
    desc: "Workday, ADP, BambooHR etc.",
    icon: FaFileAlt,
    iconBg: "bg-yellow-400",
  },
  {
    title: "Data Warehouses / Data Lakes",
    desc: "Snowflake, Redshift etc.",
    icon: FaDatabase,
    iconBg: "bg-green-400",
  },
  {
    title: "Project Management Tools",
    desc: "Asana, Jira, MS Projects etc.",
    icon: FaProjectDiagram,
    iconBg: "bg-teal-400",
  },
  {
    title: "Spreadsheets / Legacy Systems",
    desc: "Excel, CSV, Legacy DBs",
    icon: FaFileCsv,
    iconBg: "bg-orange-400",
  },
];

const rightSideItems = [
  {
    title: "Dashboards & Visualizations",
    desc: "Charts, Reports, Analytics",
    icon: FaChartBar,
    iconBg: "bg-blue-400",
  },
  {
    title: "Standard & Custom Reports",
    desc: "P&L, BalanceSheet, Cashflow, Ad-hoc, Consolidated Reports",
    icon: FaFileAlt,
    iconBg: "bg-purple-400",
  },
  {
    title: "Forecasts & Planning",
    desc: "Revenue Forecasting, Workforce Planning, Scenario Modeling, AI-driven forecasts",
    icon: FaChartLine,
    iconBg: "bg-green-400",
  },
  {
    title: "Budgeting & Planning Modules",
    desc: "OPEX/CAPEX, Headcount, Department-level Budgets",
    icon: FaMoneyBill,
    iconBg: "bg-yellow-500",
  },
  {
    title: "Advanced Insights Powered by AI",
    desc: "Actionable Insights for Revenue, Cash, Expenses, Board-ready Insights",
    icon: FaLightbulb,
    iconBg: "bg-orange-500",
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, type: "spring", stiffness: 80 },
  }),
};

const hoverAnimation = {
  scale: 1.05,
  transition: { duration: 0.3, type: "spring", stiffness: 120 },
};

const ArchitectureFlow = () => {
  return (
    <div className="bg-white">
      {/* Header Section */}
      <div className="max-w-3xl mx-auto md:p-0 p-5 ">
        <div className="text-center p-0 md:pt-12">
          <h1 className="text-4xl md:4xl   font-bold text- text-sky-900 mb-3">
            AI-Powered FP&A Platform for Connected, Confident Planning
          </h1>
          <p className="text-xl text-justify text-sky-800 max-w-4xl mx-auto leading-relaxed">
            LedgerAI unifies planning across Finance, Sales, and Workforce
            in one AI-powered platform. By automating data cleansing, modeling,
            and governance, it delivers accurate forecasts, budgets, and
            dashboards that connect every part of the business.
          </p>
        </div>
      </div>


      {/* Large screen  */}
      {/* Flow Section */}
      <div className="w-full md:block hidden   min-h-screen bg-white flex items-center justify-center p-10">
        <ArcherContainer strokeColor="#0ea5e9" strokeWidth={2.0} endMarker>
          <div className="grid grid-cols-3 gap-40 items-center">
            {/* Left Column */}
            <div className="flex flex-col gap-2">
              {leftSideItems.map((item, i) => (
                <ArcherElement
                  key={i}
                  id={`left-${i}`}
                  relations={[
                    {
                      targetId: "center",
                      targetAnchor: "left",
                      sourceAnchor: "right",
                      style: { strokeDasharray: "4,4", curveStrength: 0 },
                    },
                  ]}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 bg-white rounded-xl shadow-md border border-blue-500 hover:shadow-lg transition flex items-center gap-3"
                  >
                    <div className={`p-2 rounded-md ${item.iconBg} text-white`}>
                      <item.icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}
            </div>

            {/* Center Column */}
            <ArcherElement
              id="center"
              relations={[
                ...rightSideItems.map((_, i) => ({
                  targetId: `right-${i}`,
                  targetAnchor: "left",
                  sourceAnchor: "right",
                  style: { strokeDasharray: "4,4", curveStrength: 0 },
                })),
              ]}
              className="animate-pulse"
            >
              <motion.div
                className="p-2 border border-blue-500 rounded-2xl shadow-lg w-72 text-center bg-gradient-to-r from-sky-100 to-blue-300"
                initial="hidden"
                animate="visible"
              >
                <h2 className="text-lg font-bold mb-5 text-sky-800">
                  LedgerAI
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {architectureItems.map((item, index) => (
                    <motion.div
                      key={index}
                      custom={index}
                      variants={itemVariants}
                      whileHover={hoverAnimation}
                      className={`p-3 rounded-lg shadow-md bg-gradient-to-br ${item.color} text-sky-900 flex flex-col items-center`}
                    >
                      <div className={`p-2 rounded-md ${item.iconBg} mb-2`}>
                        <item.icon className="text-lg text-white" />
                      </div>
                      <h3 className="text-sm text-white font-medium">{item.title}</h3>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </ArcherElement>

            {/* Right Column */}
            <div className="flex flex-col gap-2">
              {rightSideItems.map((item, i) => (
                <ArcherElement key={i} id={`right-${i}`}>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 bg-white rounded-xl shadow-md border border-blue-500 hover:shadow-lg transition flex items-center gap-3"
                  >
                    <div className={`p-2 rounded-md ${item.iconBg} text-white`}>
                      <item.icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}
            </div>
          </div>
        </ArcherContainer>
      </div>



              {/* small screen  */}

                 <div className="w-full md:hidden block  min-h-screen bg-white flex items-center flex-col justify-center p-2">
        <ArcherContainer strokeColor="#0ea5e9" strokeWidth={2.8} endMarker>
          <div className="grid grid-cols-1 gap-10 items-center">
            {/* Left Column */}
            <div className="flex flex-col gap-2">
              {leftSideItems.map((item, i) => (
                <ArcherElement
                  // key={i}
                  // id={`left-${i}`}
                  // relations={[
                  //   {
                  //     targetId: "center",
                  //     targetAnchor: "left",
                  //     sourceAnchor: "right",
                  //     style: { strokeDasharray: "4,4", curveStrength: 0 },
                  //   },
                  // ]}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 bg-white rounded-xl shadow-md border border-blue-500 hover:shadow-lg transition flex items-center gap-3"
                  >
                    <div className={`p-2 rounded-md ${item.iconBg} text-white`}>
                      <item.icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}

              <div className="flex items-center mt-5 justify-center ">
                <PiArrowFatLinesDownFill size={40} className="text-sky-900 animate-bounce" />
</div>
            </div>

            {/* Center Column */}
            <ArcherElement
              // id="center"
              // relations={[
              //   ...rightSideItems.map((_, i) => ({
              //     targetId: `right-${i}`,
              //     targetAnchor: "left",
              //     sourceAnchor: "right",
              //     style: { strokeDasharray: "4,4", curveStrength: 0 },
              //   })),
              // ]}
              className="animate-pulse"
            >
              <motion.div
                className="p-2 border border-blue-500 rounded-2xl shadow-lg w-88 mx-auto text-center bg-gradient-to-r from-sky-100 to-blue-300"
                initial="hidden"
                animate="visible"
              >
                <h2 className="text-lg font-bold mb-5 text-sky-800">
                  LedgerAI
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {architectureItems.map((item, index) => (
                    <motion.div
                      key={index}
                      custom={index}
                      variants={itemVariants}
                      whileHover={hoverAnimation}
                      className={`p-3 rounded-lg shadow-md bg-gradient-to-br ${item.color} text-sky-900 flex flex-col items-center`}
                    >
                      <div className={`p-2 rounded-md ${item.iconBg} mb-2`}>
                        <item.icon className="text-lg text-white" />
                      </div>
                      <h3 className="text-sm text-white font-medium">{item.title}</h3>
                    </motion.div>
                  ))}
                  
                </div>
              </motion.div>
              
              
            </ArcherElement>
            

            {/* Right Column */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center ">
                <PiArrowFatLinesDownFill size={40} className="text-sky-900 animate-bounce" />
</div>
              {rightSideItems.map((item, i) => (
                <ArcherElement 
                // key={i} id={`right-${i}`}
                >
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="p-4 bg-white rounded-xl shadow-md border border-blue-500 hover:shadow-lg transition flex items-center gap-3"
                  >
                    <div className={`p-2 rounded-md ${item.iconBg} text-white`}>
                      <item.icon className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                </ArcherElement>
              ))}
              
            </div>
          </div>
        </ArcherContainer>
      </div>



    </div>
  );
};

export default ArchitectureFlow;
