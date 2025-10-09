import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FiTrendingUp, 
  FiPieChart, 
  FiDollarSign, 
  FiBarChart2, 
  FiUsers, 
  FiCheckCircle,
  FiArrowRight,
  FiPlay,
  FiCalendar,
  FiLayers,
  FiEye,
  FiChevronDown,
  FiChevronUp,
  FiShield,
  FiDatabase,
  FiClock,
  FiAward,
  FiTarget,
  FiBox
} from "react-icons/fi";
import { Link } from "react-router-dom";
import finace1 from "../assets/Dashboard-images/finace1.avif"
import finace2 from "../assets/Dashboard-images/finace2.avif"
import finace3 from "../assets/Dashboard-images/finace3.avif"
import finace4 from "../assets/Dashboard-images/finace4.avif"


// Animation variants
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

const fadeInX = (x = 30, delay = 0) => ({
  initial: { opacity: 0, x },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

const Feature = ({ title, desc, delay = 0.2, icon }) => (
  <motion.div 
    className="flex items-start mb-6 p-6 rounded-xl bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300"
    {...fadeInX(-20, delay)}
    whileHover={{ y: -5 }}
  >
    <div className="bg-blue-100 p-3 rounded-full mr-4 flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-lg text-blue-900 mb-2">{title}</h4>
      <p className="text-blue-950">{desc}</p>
    </div>
  </motion.div>
);

const MediaCard = ({ src, alt, delay = 0 }) => (
  <motion.div 
    className="rounded-2xl overflow-hidden shadow-2xl border-8 border-white relative"
    {...fadeInX(24, delay)}
    whileHover={{ 
      scale: 1.02,
      transition: { duration: 0.3 }
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent z-10 pointer-events-none"></div>
    <img src={src} alt={alt} className="w-full h-auto" />
  </motion.div>
);

const StatCard = ({ number, label, icon, delay = 0 }) => (
  <motion.div 
    className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md text-center"
    {...fadeUp(delay)}
    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
  >
    <div className="text-blue-600 flex justify-center mb-3">{icon}</div>
    <div className="text-3xl font-bold text-blue-900 mb-1">{number}</div>
    <div className="text-blue-950 font-medium">{label}</div>
  </motion.div>
);

const FinancePage = () => {
  return (
    <div className="min-h-screen font-sans md:mt-0 mt-5">
      {/* Hero Section */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 text-white ">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              {...fadeUp(0)}
            >
              Transform Your Financial Operations
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl opacity-90 mb-8 max-w-3xl"
              {...fadeUp(0.1)}
            >
              Advanced financial planning tools powered by AI to drive business growth and efficiency
            </motion.p>
            {/* <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              {...fadeUp(0.2)}
            >
              <button className="bg-white text-blue-950 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl">
                Get Started <FiArrowRight className="ml-2" />
              </button>
              <button className="border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all">
                Watch Demo <FiPlay className="ml-2" />
              </button>
            </motion.div> */}
          </div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
            {...fadeUp(0.3)}
          >
            <StatCard 
              number="97%" 
              label="Customer Satisfaction" 
              icon={<FiAward className="text-2xl" />} 
            />
            <StatCard 
              number="42%" 
              label="Cost Reduction" 
              icon={<FiDollarSign className="text-2xl" />} 
            />
            <StatCard 
              number="3.5x" 
              label="Faster Reporting" 
              icon={<FiClock className="text-2xl" />} 
            />
            <StatCard 
              number="500+" 
              label="Companies Served" 
              icon={<FiUsers className="text-2xl" />} 
            />
          </motion.div>
        </div>
      </div>

      {/* AI Reporting */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-b from-sky-50 to-blue-200 ">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
                {...fadeInX(-24, 0)}
              >
                AI-Powered Financial Intelligence
              </motion.h2>
              <motion.p 
                className="text-lg text-blue-950 mb-8"
                {...fadeInX(-24, 0.1)}
              >
                Leverage cutting-edge artificial intelligence to transform raw financial data into actionable strategic insights with minimal effort.
              </motion.p>

              <Feature
                title="Automated Variance Analysis"
                desc="Our AI algorithms automatically detect significant variances, explain the underlying drivers, and propose data-driven next steps for optimal financial performance."
                delay={0.2}
                icon={<FiTrendingUp className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Natural Language Insights"
                desc="Get plain-English explanations of complex financial trends and patterns without requiring data science expertise or technical knowledge."
                delay={0.3}
                icon={<FiPieChart className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Predictive Forecasting"
                desc="Utilize machine learning models to generate accurate financial forecasts based on historical data, market trends, and predictive analytics."
                delay={0.4}
                icon={<FiTarget className="text-blue-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard 
              // src={"https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1011&q=80"}
              src={finace1}
               alt="AI-powered financial dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Collaborative Forecasting */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-b from-sky-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
                {...fadeInX(24, 0)}
              >
                Collaborative Financial Planning
              </motion.h2>
              <motion.p 
                className="text-lg text-blue-950 mb-8"
                {...fadeInX(24, 0.1)}
              >
                Break down organizational silos and build more accurate financial forecasts with integrated cross-functional input and real-time collaboration.
              </motion.p>

              <Feature
                title="Department-wide Participation"
                desc="Invite stakeholders from sales, marketing, operations, HR, and other departments to contribute directly to the financial planning process."
                delay={0.2}
                icon={<FiUsers className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Version Control and Audit Logs"
                desc="Maintain complete visibility with comprehensive change history, audit trails, and version control for all financial planning activities."
                delay={0.3}
                icon={<FiCalendar className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Real-time Collaboration"
                desc="Work simultaneously with team members across your organization with live updates, comments, and notification systems."
                delay={0.4}
                icon={<FiDatabase className="text-blue-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard
              //  src={"https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1011&q=80"}
                             src={finace2}
 
               alt="Collaborative forecasting dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Budget Management */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-b from-blue-50 to-indigo-50 ">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
                {...fadeInX(-24, 0)}
              >
                Strategic Budget Management
              </motion.h2>
              <motion.p 
                className="text-lg text-blue-950 mb-8"
                {...fadeInX(-24, 0.1)}
              >
                Streamline your financial planning process with powerful tools specifically designed for the way modern finance teams work.
              </motion.p>

              <Feature
                title="Multi-Scenario Budgeting"
                desc="Create, compare, and stress-test multiple budget scenarios to make informed decisions based on various business conditions and assumptions."
                delay={0.2}
                icon={<FiLayers className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Approval Workflows"
                desc="Implement customizable approval workflows that ensure proper governance, control, and compliance throughout the budgeting process."
                delay={0.3}
                icon={<FiCheckCircle className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Expense Tracking"
                desc="Monitor and control expenses in real-time with automated categorization, policy enforcement, and exception reporting."
                delay={0.4}
                icon={<FiShield className="text-blue-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard
              //  src={"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                             src={finace3}

               alt="Budget management dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* KPI Dashboards */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-b from-sky-200 to-blue-50">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
                {...fadeInX(24, 0)}
              >
                Interactive KPI Dashboards
              </motion.h2>
              <motion.p 
                className="text-lg text-blue-950 mb-8"
                {...fadeInX(24, 0.1)}
              >
                Access real-time, customizable dashboards that focus on the financial metrics that truly matter to your business performance.
              </motion.p>

              <Feature
                title="Custom Visualizations"
                desc="Tailor your financial dashboards with drag-and-drop simplicity to create the exact visualizations that meet your reporting needs."
                delay={0.2}
                icon={<FiEye className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Drill-Down Capabilities"
                desc="Explore the drivers behind your financial numbers with intuitive drill-down capabilities that reveal the details behind summary metrics."
                delay={0.3}
                icon={<FiBarChart2 className="text-blue-600 text-xl" />}
              />
              <Feature
                title="Automated Reporting"
                desc="Schedule and distribute financial reports automatically to stakeholders, with personalized views based on their roles and preferences."
                delay={0.4}
                icon={<FiBox className="text-blue-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard
              //  src={"https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                             src={finace4}

               alt="KPI dashboards" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 lg:py-10 relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white ">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              {...fadeUp(0)}
            >
              Ready to Transform Your Finance Function?
            </motion.h2>

            <motion.p 
              className="text-xl opacity-90 mb-10"
              {...fadeUp(0.1)}
            >
              Join thousands of finance teams using our platform to drive strategy and growth.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              {...fadeUp(0.2)}
            >
              <Link to="/contact" className="bg-white text-blue-950 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl">
                Request a Demo <FiArrowRight className="ml-2" />
              </Link>
              {/* <button className="border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all">
                Contact Sales <FiPlay className="ml-2 transform rotate-90" />
              </button> */}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancePage;