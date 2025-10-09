import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FiUsers, 
  FiTrendingUp, 
  FiPieChart, 
  FiDollarSign, 
  FiBarChart2, 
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
  FiBox,
  FiFileText,
  FiBriefcase,
  FiHeart
} from "react-icons/fi";
import { Link } from "react-router-dom";
import hr1 from "../assets/Dashboard-images/hr1.avif"
import hr2 from "../assets/Dashboard-images/hr2.avif"
import hr3 from "../assets/Dashboard-images/hr3.avif"
import hr4 from "../assets/Dashboard-images/hr4.avif"
import hr5 from "../assets/Dashboard-images/hr5.avif"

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
    <div className="bg-purple-100 p-3 rounded-full mr-4 flex-shrink-0">
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-lg text-purple-900 mb-2">{title}</h4>
      <p className="text-sky-900">{desc}</p>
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
    <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-transparent z-10 pointer-events-none"></div>
    <img 
    src={src}
     alt={alt} className="w-full h-auto" />
  </motion.div>
);

const Accordion = ({ title, children, isOpen, onClick }) => (
  <div className="border-b border-purple-100 last:border-b-0">
    <button
      className="w-full py-4 text-left flex justify-between items-center text-purple-900 font-semibold text-lg"
      onClick={onClick}
    >
      {title}
      {isOpen ? <FiChevronUp className="text-purple-600" /> : <FiChevronDown className="text-purple-600" />}
    </button>
    <motion.div
      initial={false}
      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden"
    >
      <div className="pb-4 text-sky-900">{children}</div>
    </motion.div>
  </div>
);

const StatCard = ({ number, label, icon, delay = 0 }) => (
  <motion.div 
    className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md text-center"
    {...fadeUp(delay)}
    whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(139, 92, 246, 0.4)" }}
  >
    <div className="text-purple-600 flex justify-center mb-3">{icon}</div>
    <div className="text-3xl font-bold text-purple-900 mb-1">{number}</div>
    <div className="text-sky-900 font-medium">{label}</div>
  </motion.div>
);

const HRPage = () => {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <div id="hero" className="relative py-14 overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-purple-950 text-white px-5 md:mt-0 mt-5">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-200 rounded-full opacity-20 blur-3xl animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-300 rounded-full opacity-20 blur-3xl animate-pulse-medium"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              {...fadeUp(0.1)}
            >
              Plan Workforce Needs with Precision
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl opacity-90  max-w-3xl"
              {...fadeUp(0.1)}
            >
              Optimize human resources with data-driven workforce planning and advanced analytics built for modern HR teams.
            </motion.p>
            {/* <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              {...fadeUp(0.2)}
            >
              <button className="bg-white text-sky-900 hover:bg-purple-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl animate-bounce-slow">
                Optimize Your Workforce <FiArrowRight className="ml-2" />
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
              number="95%" 
              label="Planning Accuracy" 
              icon={<FiTarget className="text-2xl" />} 
            />
            <StatCard 
              number="40%" 
              label="Cost Reduction" 
              icon={<FiDollarSign className="text-2xl" />} 
            />
            <StatCard 
              number="2.8x" 
              label="Faster Planning" 
              icon={<FiClock className="text-2xl" />} 
            />
            <StatCard 
              number="350+" 
              label="HR Teams Served" 
              icon={<FiUsers className="text-2xl" />} 
            />
          </motion.div>
        </div>
      </div>

      {/* Manpower Planning */}
      <div id="manpower-planning" className="py-10 px-5 relative overflow-hidden bg-gradient-to-b from-blue-200 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-purple-900 mb-4"
                {...fadeInX(-24, 0)}
              >
                Strategic Manpower Planning
              </motion.h2>
              <motion.p 
                className="text-lg text-sky-900 mb-8"
                {...fadeInX(-24, 0.1)}
              >
                Strategically align your workforce with business objectives through data-driven planning and forecasting.
              </motion.p>

              <Feature
                title="Strategic Workforce Alignment"
                desc="Align talent strategy with organizational goals using comprehensive workforce planning and gap analysis tools."
                delay={0.2}
                icon={<FiTarget className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Skills Inventory Management"
                desc="Maintain a living inventory of skills and competencies to surface gaps and opportunities across your organization."
                delay={0.3}
                icon={<FiDatabase className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Capacity Planning"
                desc="Forecast workforce capacity needs based on projected growth, turnover, and strategic initiatives."
                delay={0.4}
                icon={<FiTrendingUp className="text-purple-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard 
              // src={"https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
              src={hr1}
               alt="Manpower planning dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Forecast vs Actual Headcount */}
      <div id="headcount" className="py-10 relative overflow-hidden bg-gradient-to-b from-white to-sky-100 px-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-purple-900 mb-4"
                {...fadeInX(24, 0)}
              >
                Forecast vs. Actual Headcount
              </motion.h2>
              <motion.p 
                className="text-lg text-sky-900 mb-8"
                {...fadeInX(24, 0.1)}
              >
                Track and analyze variances between planned and actual headcount to optimize your hiring strategy.
              </motion.p>

              <Feature
                title="Variance Analysis"
                desc="Identify discrepancies across departments and roles to refine plans and reduce surprises in your workforce strategy."
                delay={0.2}
                icon={<FiBarChart2 className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Trend Forecasting"
                desc="Use historical patterns and predictive analytics to forecast hiring needs and adjust recruitment in real time."
                delay={0.3}
                icon={<FiTrendingUp className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Scenario Modeling"
                desc="Create multiple hiring scenarios to understand the impact of different growth strategies on headcount needs."
                delay={0.4}
                icon={<FiLayers className="text-purple-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard 
              // src={"https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                            src={hr2}

               alt="Headcount forecast vs actual dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Churn / Retention Analytics */}
      <div id="retention" className="py-10 relative overflow-hidden bg-gradient-to-b from-white to-blue-200 px-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-purple-900 mb-4"
                {...fadeInX(-24, 0)}
              >
                Churn & Retention Analytics
              </motion.h2>
              <motion.p 
                className="text-lg text-sky-900 mb-8"
                {...fadeInX(-24, 0.1)}
              >
                Reduce turnover and improve retention with predictive analytics and actionable insights.
              </motion.p>

              <Feature
                title="Turnover Predictors"
                desc="Spot early warning signs of attrition using AI-powered models trained on historical signals and employee data."
                delay={0.2}
                icon={<FiHeart className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Retention Strategies"
                desc="Design targeted interventions tied to drivers of employee satisfaction and role longevity."
                delay={0.3}
                icon={<FiShield className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Employee Sentiment Analysis"
                desc="Measure and track employee sentiment through surveys, feedback, and engagement metrics."
                delay={0.4}
                icon={<FiUsers className="text-purple-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard
              //  src={"https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                             src={hr3}

               alt="Retention analytics dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Salary Benchmarking & Planning */}
      <div id="salary-benchmarking" className="py-10 relative overflow-hidden bg-gradient-to-b from-pink-50 to-white px-5">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-purple-900 mb-4"
                {...fadeInX(24, 0)}
              >
                Salary Benchmarking & Planning
              </motion.h2>
              <motion.p 
                className="text-lg text-sky-900 mb-8"
                {...fadeInX(24, 0.1)}
              >
                Ensure competitive compensation with market-aligned benchmarking and precise planning tools.
              </motion.p>

              <Feature
                title="Market Comparisons"
                desc="Benchmark compensation by role, seniority, and region to stay competitive in the talent market."
                delay={0.2}
                icon={<FiDollarSign className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Compensation Planning"
                desc="Plan merit cycles, bonuses, and equity with budget guardrails and approval workflows."
                delay={0.3}
                icon={<FiBriefcase className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Pay Equity Analysis"
                desc="Identify and address pay disparities across gender, ethnicity, and other demographic factors."
                delay={0.4}
                icon={<FiCheckCircle className="text-purple-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard 
              // src={"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                            src={hr4}

              alt="Salary benchmarking dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* Instant Report Exports */}
      <div id="reports" className="py-10 relative overflow-hidden bg-gradient-to-b from-white to-blue-50 px-5"  >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-purple-900 mb-4"
                {...fadeInX(-24, 0)}
              >
                Instant Report Exports for Leadership
              </motion.h2>
              <motion.p 
                className="text-lg text-sky-900 mb-8"
                {...fadeInX(-24, 0.1)}
              >
                Generate comprehensive HR reports in one click for executive reviews and data-driven decisions.
              </motion.p>

              <Feature
                title="Customizable Templates"
                desc="Create and save report templates tailored to leadership needs and reporting cadences."
                delay={0.2}
                icon={<FiFileText className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Automated Distribution"
                desc="Schedule and send reports to stakeholders automatically with audit-ready delivery logs."
                delay={0.3}
                icon={<FiCalendar className="text-purple-600 text-xl" />}
              />
              <Feature
                title="Data Visualization"
                desc="Transform complex HR data into clear, actionable visualizations for executive consumption."
                delay={0.4}
                icon={<FiEye className="text-purple-600 text-xl" />}
              />
            </div>

            <div className="w-full lg:w-1/2">
              <MediaCard 
              // src={"https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1050&q=80"}
                            src={hr5}

              alt="Leadership HR reports dashboard" delay={0.1} />
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div id="cta" className="py-10 relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-700 to-purple-500 text-white px-5">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6"
              {...fadeUp(0)}
            >
              Ready to Transform Your HR Strategy?
            </motion.h2>

            <motion.p 
              className="text-xl opacity-90 mb-10"
              {...fadeUp(0.1)}
            >
              Join forward-thinking HR teams using our platform to optimize workforce planning and drive success.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              {...fadeUp(0.2)}
            >
              <Link to="/contact" className="bg-white text-sky-900 hover:bg-purple-50 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl animate-pulse">
                Request a Demo <FiArrowRight className="ml-2" />
              </Link>
              {/* <button className="border-2 border-white text-white hover:bg-white/10 font-semibold py-3 px-8 rounded-full flex items-center justify-center transition-all">
                Contact HR Solutions <FiPlay className="ml-2 transform rotate-90" />
              </button> */}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse-medium {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.25; }
        }
        @keyframes bounce-slow {
          0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            transform: translate3d(0, -8px, 0);
          }
          70% {
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0, -2px, 0);
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-pulse-medium {
          animation: pulse-medium 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default HRPage;