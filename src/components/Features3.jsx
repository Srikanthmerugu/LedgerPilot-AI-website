import React, { useState } from 'react';
import { FiBarChart2, FiTrendingUp, FiFileText, FiTarget, FiDollarSign, FiUsers, FiZoomIn, FiZoomOut } from 'react-icons/fi';
// import image from '../assets/Dashboard-images/Architecture.jpg';
import image from '../assets/Dashboard-images/ai-handle.jpg';
import { Link } from 'react-router-dom';

const Features3 = () => {
  const [zoomLevel, setZoomLevel] = useState(1.2);
  const [isZoomed, setIsZoomed] = useState(false);

  const handleZoomIn = () => {
    if (zoomLevel < 2) {
      setZoomLevel(zoomLevel + 0.2);
      setIsZoomed(true);
    }
  };

  const handleZoomOut = () => {
    if (zoomLevel > 1) {
      setZoomLevel(zoomLevel - 0.2);
      if (zoomLevel <= 1.2) setIsZoomed(false);
    }
  };

  const features = [
    {
      id: 1,
      title: "Dashboard",
      description: "Real-time dashboards with anomaly detection and predictive insights—so you see issues before they happen and act with confidence.",
      icon: <FiBarChart2 className="text-2xl" />,
      color: "blue"
    },
    {
      id: 2,
      title: "Virtual CFO",
      description: "Your AI-powered Virtual CFO—delivering instant financial guidance through natural language Q&A. Get clear, strategic insights on demand.",
      icon: <FiTarget className="text-2xl" />,
      color: "purple"
    },
    {
      id: 3,
      title: "Intelligent Forecasting",
      description: "AI-powered forecasting that looks beyond the numbers. Anticipate revenue and cash flow with confidence, explore what-if scenarios.",
      icon: <FiTrendingUp className="text-2xl" />,
      color: "green"
    },
    {
      id: 4,
      title: "Expense Optimization",
      description: "Turn expense management into a strategic advantage. LedgerAI uncovers hidden savings, streamlines costs, and ensures every dollar supports growth.",
      icon: <FiDollarSign className="text-2xl" />,
      color: "orange"
    },
    {
      id: 5,
      title: "Automated Reporting",
      description: "Generate accurate reports instantly—without manual effort. LedgerAI delivers real-time insights across finance, sales, and workforce.",
      icon: <FiFileText className="text-2xl" />,
      color: "indigo"
    },
    {
      id: 6,
      title: "Budgeting & Performance",
      description: "Align budgets, KPIs, and business goals in one platform. Track performance in real time, adjust plans proactively.",
      icon: <FiUsers className="text-2xl" />,
      color: "red"
    }
  ];

  const differentiators = [
    {
      id: 1,
      title: "All-in-One Business Planning",
      description: "Finance, Sales, and Workforce planning seamlessly integrated in a single platform. Eliminate silos and align every team toward shared business goals."
    },
    {
      id: 2,
      title: "AI That Thinks Like You",
      description: "Our AI doesn't just process data—it identifies trends, flags risks, and recommends actionable strategies for smarter decisions."
    },
    {
      id: 3,
      title: "Conversational Insights",
      description: "Ask questions in plain language and get instant, actionable answers. Bring data to everyone in the organization, not just analysts."
    },
    {
      id: 4,
      title: "Real-time Collaboration",
      description: "Work together across departments with live dashboards, shared reports, and synchronized planning. Accelerate decision-making."
    },
    {
      id: 5,
      title: "Cloud Security",
      description: "Enterprise-grade security ensures your data is always protected, compliant, and accessible without infrastructure risks."
    },
    {
      id: 6,
      title: "Advanced Analytics",
      description: "Transform complex data into clear, actionable insights with predictive modeling, scenario analysis, and KPIs."
    }
  ];

  const getColorClasses = (color) => {
    switch(color) {
      case "blue": return "bg-blue-100 text-blue-600";
      case "purple": return "bg-purple-100 text-purple-600";
      case "green": return "bg-green-100 text-green-600";
      case "orange": return "bg-orange-100 text-orange-600";
      case "indigo": return "bg-indigo-100 text-indigo-600";
      case "red": return "bg-red-100 text-red-600";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-sky-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-sky-900 mb-4">
            AI-Powered FP&A Platform for Connected, Confident Planning
          </h1>
          <p className="text-xl text-sky-800 max-w-4xl mx-auto leading-relaxed">
            LedgerAI unifies planning across Finance, Sales, and Workforce in one AI-powered platform. 
            By automating data cleansing, modeling, and governance, it delivers accurate forecasts, budgets, 
            and dashboards that connect every part of the business.
          </p>
        </div>
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Left Column - 6 feature cards */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={feature.id}
                className="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-sky-100 transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start mb-4">
                  <div className={`p-3 rounded-lg ${getColorClasses(feature.color)}`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-sky-800 ml-4">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
          
          {/* Right Column - Image with zoom controls */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sticky top-24">
              <div className="rounded-xl overflow-hidden shadow-xl border-4 border-white relative">
                <div className="absolute top-4 right-4 z-10 flex space-x-2">
                  <button 
                    onClick={handleZoomIn}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-sky-50 transition-colors"
                    disabled={zoomLevel >= 2}
                  >
                    <FiZoomIn className="text-sky-700" />
                  </button>
                  <button 
                    onClick={handleZoomOut}
                    className="p-2 bg-white rounded-full shadow-md hover:bg-sky-50 transition-colors"
                    disabled={zoomLevel <= 1}
                  >
                    <FiZoomOut className="text-sky-700" />
                  </button>
                </div>
                <div className="overflow-hidden rounded-lg">
                  <img 
                    src={image} 
                    alt="Platform Architecture" 
                    className="w-full h-96 object-cover transition-transform duration-500"
                    // style={{ transform: `scale(${zoomLevel})` }}
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-900 to-transparent p-4 text-white text-sm">
                  {isZoomed ? "Scroll to explore the architecture" : "Zoom in to explore details"}
                </div>
              </div>
              
              <div className="mt-6 bg-sky-700 text-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">Experience the Difference</h3>
                <p className="mb-4">Our platform architecture is designed for seamless integration and powerful analytics.</p>
                <Link to="/contact" className="px-6 py-2 bg-white text-sky-700 rounded-lg font-medium hover:bg-sky-50 transition-colors">
                  Request a Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* What Sets Us Apart Section */}
        {/* <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-sky-900 text-center mb-12">What Sets Us Apart</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              <div 
                key={item.id}
                className="p-6 bg-sky-50 rounded-xl border border-sky-100 hover:bg-white transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-4">
                  <div className="text-2xl font-bold text-sky-700 mr-3">{item.id}.</div>
                  <h3 className="text-xl font-semibold text-sky-800">{item.title}</h3>
                </div>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Features3;