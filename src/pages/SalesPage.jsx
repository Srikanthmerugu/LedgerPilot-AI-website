import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  FiTrendingUp, 
  FiPieChart, 
  FiDollarSign, 
  FiBarChart2, 
  FiUsers, 
  FiArrowRight,
  FiPlay,
  FiEye,
  FiChevronDown,
  FiChevronUp,
  FiShield,
  FiDatabase,
  FiClock,
  FiAward,
  FiTarget,
  FiFileText,
  FiCpu,
  FiCreditCard,
  FiActivity,
  FiLink
} from "react-icons/fi";
import { Link } from "react-router-dom";
import sales1 from "../assets/Dashboard-images/sales1.avif"
import sales2 from "../assets/Dashboard-images/sales2.avif"
import sales3 from "../assets/Dashboard-images/sales3.avif"
import sales4 from "../assets/Dashboard-images/sales4.avif"
// import sales5 from "../assets/Dashboard-images/sales4.avif"

// Animation variants
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

const fadeInX = (x = 30, delay = 0) => ({
  initial: { opacity: 0, x },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6, ease: "easeOut", delay },
});

const SectionContainer = ({ children, variant = "light", id, className = "" }) => {
  const variants = {
    hero: "bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950",
    a: "bg-gradient-to-b from-blue-100 to-white",
    b: "bg-gradient-to-b from-blue-50 to-blue-200",
    c: "bg-gradient-to-b from-blue-50 to-sky-50",
    d: "bg-gradient-to-b from-sky-200 to-blue-50",
    e: "bg-gradient-to-b from-white to-indigo-50",
    cta: "bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500",
    dark: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950",
  };

  return (
    <div
      id={id}
      className={`py-16 lg:py-20 relative overflow-hidden ${variants[variant]} ${className}`}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-blue-300 rounded-full opacity-20 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {children}
      </div>
    </div>
  );
};

const Feature = ({ title, desc, delay = 0.2, icon }) => (
  <motion.div 
    className="flex items-start mb-6 p-5 rounded-xl bg-white/80 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300"
    {...fadeInX(-20, delay)}
    whileHover={{ y: -4 }}
  >
    <div className="bg-blue-100 p-3 rounded-full mr-4 flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-lg text-blue-900 mb-2">{title}</h4>
      <p className="text-blue-700">{desc}</p>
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

const Accordion = ({ title, children, isOpen, onClick }) => (
  <div className="border-b border-blue-100 last:border-b-0">
    <button
      className="w-full py-4 text-left flex justify-between items-center text-blue-900 font-semibold text-lg hover:text-blue-700 transition-colors"
      onClick={onClick}
    >
      {title}
      {isOpen ? <FiChevronUp className="text-blue-600" /> : <FiChevronDown className="text-blue-600" />}
    </button>
    <motion.div
      initial={false}
      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      <div className="pb-4 text-blue-700">{children}</div>
    </motion.div>
  </div>
);

const StatCard = ({ number, label, icon, delay = 0 }) => (
  <motion.div 
    className="bg-white/80 backdrop-blur-sm p-5 rounded-xl shadow-md text-center"
    {...fadeUp(delay)}
    whileHover={{ y: -4, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
  >
    <div className="text-blue-600 flex justify-center mb-3">{icon}</div>
    <div className="text-3xl font-bold text-blue-900 mb-1">{number}</div>
    <div className="text-blue-700 font-medium">{label}</div>
  </motion.div>
);

const SalesPage = () => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <SectionContainer variant="hero" id="hero" className="text-white md:mt-0 mt-5">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            {...fadeUp(0)}
          >
            Plan, Forecast, and Track Sales Like Never Before
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl opacity-90  max-w-3xl"
            {...fadeUp(0.1)}
          >
            Transform your sales operations with AI-powered forecasting and real-time analytics designed for high-performance teams.
          </motion.p>
          {/* <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            {...fadeUp(0.2)}
          >
            <button className="bg-white text-blue-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl">
              Boost Your Sales Now <FiArrowRight className="ml-2" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all">
              Watch Demo <FiPlay className="ml-2" />
            </button>
          </motion.div> */}
        </div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-7"
          {...fadeUp(0.3)}
        >
          <StatCard 
            number="27%" 
            label="Average Revenue Growth" 
            icon={<FiTrendingUp className="text-2xl" />} 
          />
          <StatCard 
            number="42%" 
            label="Forecast Accuracy" 
            icon={<FiTarget className="text-2xl" />} 
          />
          <StatCard 
            number="3.2x" 
            label="Faster Sales Cycles" 
            icon={<FiClock className="text-2xl" />} 
          />
          <StatCard 
            number="500+" 
            label="Sales Teams Served" 
            icon={<FiUsers className="text-2xl" />} 
          />
        </motion.div>
      </SectionContainer>

      {/* AI-Powered Sales Forecasting */}
      <SectionContainer variant="a" id="ai-forecasting">
        <div className="flex flex-col lg:flex-row items-center gap-8 px-0">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
              {...fadeInX(-24, 0)}
            >
              AI-Powered Sales Forecasting
            </motion.h2>
            <motion.p 
              className="text-lg text-blue-700 mb-6"
              {...fadeInX(-24, 0.1)}
            >
              Leverage artificial intelligence to predict sales trends and identify opportunities with precision accuracy.
            </motion.p>

            <Feature
              title="Predictive Analytics"
              desc="Our AI engine analyzes historical data, market trends, and seasonal patterns to generate accurate sales forecasts."
              delay={0.2}
              icon={<FiCpu className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Opportunity Scoring"
              desc="Automatically score and prioritize leads based on their likelihood to convert, focusing on high-value prospects."
              delay={0.3}
              icon={<FiAward className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Market Trend Analysis"
              desc="Identify emerging market trends and adjust your sales strategy to capitalize on new opportunities."
              delay={0.4}
              icon={<FiTrendingUp className="text-blue-600 text-xl" />}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <MediaCard 
            
            // src={"https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"} 
            src={sales1}
            alt="AI sales forecasting dashboard" delay={0.1} />
          </div>
        </div>
      </SectionContainer>

      {/* Sales Budgeting Tools */}
      <SectionContainer variant="b" id="budgeting">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-8 px-0">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
              {...fadeInX(24, 0)}
            >
              Sales Budgeting Tools
            </motion.h2>
            <motion.p 
              className="text-lg text-blue-700 mb-6"
              {...fadeInX(24, 0.1)}
            >
              Allocate resources effectively and maximize ROI with intelligent sales budgeting tools.
            </motion.p>

            <Feature
              title="Expense Management"
              desc="Track and optimize sales expenses—from travel and entertainment to marketing and lead generation costs."
              delay={0.2}
              icon={<FiCreditCard className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Commission Planning"
              desc="Model different commission structures and accurately forecast compensation expenses."
              delay={0.3}
              icon={<FiDollarSign className="text-blue-600 text-xl" />}
            />
            <Feature
              title="ROI Analysis"
              desc="Measure the return on investment for various sales initiatives and optimize your budget allocation."
              delay={0.4}
              icon={<FiBarChart2 className="text-blue-600 text-xl" />}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <MediaCard 
            
            // src={"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
            src={sales2}
            alt="Sales budgeting dashboard" delay={0.1} />
          </div>
        </div>
      </SectionContainer>

      {/* Real-time Pipeline and Conversion KPIs */}
      <SectionContainer variant="c" id="pipeline">
        <div className="flex flex-col lg:flex-row items-center gap-8 px-0">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
              {...fadeInX(-24, 0)}
            >
              Real-time Pipeline & Conversion KPIs
            </motion.h2>
            <motion.p 
              className="text-lg text-blue-700 mb-6"
              {...fadeInX(-24, 0.1)}
            >
              Monitor sales performance with real-time metrics that matter.
            </motion.p>

            <Feature
              title="Pipeline Visibility"
              desc="Gain complete visibility into the pipeline with stage-by-stage analysis and forecasting."
              delay={0.2}
              icon={<FiEye className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Conversion Analytics"
              desc="Track conversion rates at each stage of the process and identify bottlenecks for improvement."
              delay={0.3}
              icon={<FiActivity className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Performance Dashboards"
              desc="Customizable dashboards that provide real-time insights into individual and team performance."
              delay={0.4}
              icon={<FiPieChart className="text-blue-600 text-xl" />}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <MediaCard 
            
            // src={"https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"} 
                        src={sales3}

            alt="Sales pipeline dashboard" delay={0.1} />
          </div>
        </div>
      </SectionContainer>

      {/* CRM Integration */}
      <SectionContainer variant="d" id="crm-integration">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-8 px-0">
          <div className="w-full lg:w-1/2">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
              {...fadeInX(24, 0)}
            >
              CRM Integration
            </motion.h2>
            <motion.p 
              className="text-lg text-blue-700 mb-6"
              {...fadeInX(24, 0.1)}
            >
              Seamlessly connect with your existing CRM ecosystem for a unified sales operations platform.
            </motion.p>

            <Feature
              title="Bi-Directional Sync"
              desc="Keep data consistent across systems with real-time, two-way synchronization between your CRM and our platform."
              delay={0.2}
              icon={<FiLink className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Unified Reporting"
              desc="Combine CRM data with financial metrics for comprehensive reporting that tells the complete story."
              delay={0.3}
              icon={<FiFileText className="text-blue-600 text-xl" />}
            />
            <Feature
              title="Workflow Automation"
              desc="Automate data entry and workflow processes between your CRM and sales planning tools."
              delay={0.4}
              icon={<FiDatabase className="text-blue-600 text-xl" />}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <MediaCard 
            // src={"https://images.unsplash.com/photo-1529101091764-c3526daf38fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                        src={sales4}

            alt="CRM integration visualization" delay={0.1} />
          </div>
        </div>
      </SectionContainer>

      {/* FAQ Section */}
     

      {/* CTA Section */}
      <SectionContainer variant="cta" id="cta" className="text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-6"
            {...fadeUp(0)}
          >
            Ready to Revolutionize Your Sales Process?
          </motion.h2>

          <motion.p 
            className="text-xl opacity-90 mb-8"
            {...fadeUp(0.1)}
          >
            Join top sales teams that use our platform to drive revenue growth and outperform targets.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            {...fadeUp(0.2)}
          >
            <Link to="/contact" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl">
              Request a Demo <FiArrowRight className="ml-2" />
            </Link>
            {/* <button className="border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all">
              Contact Sales <FiPlay className="ml-2 transform rotate-90" />
            </button> */}
          </motion.div>
        </div>
      </SectionContainer>
    </div>
  );
};

export default SalesPage;