import React from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiTrendingUp, FiUsers, FiDollarSign, FiFileText, FiTarget, FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom arrow components
const SampleNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow next-arrow`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      <FiChevronRight className="text-white text-xl" />
    </div>
  );
};

const SamplePrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-arrow prev-arrow`}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      <FiChevronLeft className="text-white text-xl" />
    </div>
  );
};

const Features = () => {
  const features = [
    {
      id: 1,
      title: "Dashboard",
      description: "Real-time dashboards with anomaly detection and predictive insights—so you see issues before they happen and act with confidence.",
      icon: <FiBarChart2 className="text-2xl" />,
      color: "from-blue-500 to-cyan-500",
      delay: 0.1
    },
    {
      id: 2,
      title: "Intelligent Forecasting",
      description: "AI-powered forecasting that looks beyond the numbers. Anticipate revenue and cash flow with confidence, explore what-if scenarios, and prepare your business for every outcome.",
      icon: <FiTrendingUp className="text-2xl" />,
      color: "from-violet-500 to-purple-500",
      delay: 0.2
    },
    {
      id: 3,
      title: "Virtual CFO",
      description: "Your AI-powered Virtual CFO—delivering instant financial guidance through natural language Q&A. Get clear, strategic insights on demand, so you can make smarter decisions without waiting for reports.",
      icon: <FiUsers className="text-2xl" />,
      color: "from-fuchsia-500 to-pink-500",
      delay: 0.3
    },
    {
      id: 4,
      title: "Expense Optimization",
      description: "Turn expense management into a strategic advantage. LedgerAI uncovers hidden savings, streamlines costs, and ensures every dollar supports growth.",
      icon: <FiDollarSign className="text-2xl" />,
      color: "from-amber-500 to-orange-500",
      delay: 0.4
    },
     {
      id: 5,
      title: "Automated Reporting",
      description: "Generate accurate reports instantly—without manual effort. LedgerAI delivers real-time insights across finance, sales, and workforce so leaders always have the numbers they need.",
      icon: <FiFileText className="text-2xl" />,
      color: "from-emerald-500 to-teal-500",
      delay: 0.5
    },
    {
      id: 6,
      title: "Budgeting & Performance",
      description: "Align budgets, KPIs, and business goals in one platform. Track performance in real time, adjust plans proactively, and ensure every department is driving measurable results.",
      icon: <FiTarget className="text-2xl" />,
      color: "from-rose-500 to-red-500",
      delay: 0.6
    }
  ];

  const whatSetsApart = [
    {
      id: 1,
      title: "All-in-One Business Planning",
      icon: "🧩",
      color: "bg-blue-100 text-blue-600"
    },
    {
      id: 2,
      title: "AI That Thinks Like You",
      icon: "🤖",
      color: "bg-purple-100 text-purple-600"
    },
    {
      id: 3,
      title: "Conversational Insights",
      icon: "💬",
      color: "bg-pink-100 text-pink-600"
    },
    {
      id: 4,
      title: "Real-time Collaboration",
      icon: "👥",
      color: "bg-amber-100 text-amber-600"
    },
    {
      id: 5,
      title: "Cloud Security",
      icon: "🔒",
      color: "bg-green-100 text-green-600"
    },
    {
      id: 6,
      title: "Advanced Analytics",
      icon: "📊",
      color: "bg-red-100 text-red-600"
    }
  ];

  // Slick carousel settings
  const carouselSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const imageVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      rotate: -5 
    },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const floatVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py- px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-4xl font-bold bg-gradient-to-r from-sky-900 to-sky-600 bg-clip-text text-transparent mb-2">
            LedgerAI Platform
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Transform your financial planning and analysis with AI-powered insights and intelligent forecasting
          </p>
        </motion.div>

        {/* Features Section */}
        <div className="mb-10">
          {/* <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl font-semibold text-slate-800 text-center mb-4"
          >
            Key Features
          </motion.h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to make data-driven financial decisions with confidence
          </p> */}
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border border-slate-100"
              >
                <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${feature.color}`}></div>
                
                
                <div className={`p-6 flex items-center gap-3 bg-gradient-to-r ${feature.color} text-white`}>
                  <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm mb-">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                
                <div className="p-6">
                  <p className="text-sky-900 ">{feature.description}</p>
                  {/* <div className="flex items-center text-sm font-medium text-blue-500 group-hover:text-blue-600 transition-colors">
                    <span>Learn more</span>
                    <FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
                  </div> */}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* What Sets Us Apart Section with Carousel */}
        {/* <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-3xl font-semibold text-slate-800 text-center mb-4"
          >
            What Sets Us Apart
          </motion.h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
            Discover the unique advantages that make LedgerAI the preferred choice for financial professionals
          </p>
          
          <div className="relative px-8">
            <Slider {...carouselSettings}>
              {whatSetsApart.map((item) => (
                <div key={item.id} className="px-4 outline-none">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ 
                      y: -5,
                      transition: { duration: 0.2 }
                    }}
                    className="bg-white rounded-xl p-6 shadow-md h-full border border-slate-100 transition-all duration-300 hover:shadow-lg"
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 ${item.color}`}>
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800">
                      {item.title}
                    </h3>
                  </motion.div>
                </div>
              ))}
            </Slider>
          </div>
        </div> */}

        {/* CTA Section */}
        {/* <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-10 shadow-lg"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Transform Your Financial Planning?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of finance professionals who use LedgerAI to make smarter decisions faster.
          </p>
          <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            Get Started Today
          </button>
        </motion.div> */}
      </div>

      <style jsx>{`
        .custom-arrow {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #06b6d4);
          display: flex !important;
          align-items: center;
          justify-content: center;
          z-index: 10;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        .custom-arrow:hover {
          background: linear-gradient(135deg, #2563eb, #0891b2);
          transform: scale(1.1);
        }
        
        .prev-arrow {
          left: -20px;
        }
        
        .next-arrow {
          right: -20px;
        }
        
        .slick-dots li button:before {
          font-size: 10px;
          color: #3b82f6;
        }
        
        .slick-dots li.slick-active button:before {
          color: #3b82f6;
        }
        
        @media (max-width: 640px) {
          .prev-arrow {
            left: -10px;
          }
          
          .next-arrow {
            right: -10px;
          }
        }
      `}</style>
    </div>
  );
};

export default Features;