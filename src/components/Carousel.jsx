import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

// Import your images
import dashboard from "../assets/Dashboard-images/dash-img.png";
import reports from "../assets/Dashboard-images/reports.png";
import forecasting from "../assets/Dashboard-images/forcasting.png";
import budgeting from "../assets/Dashboard-images/budjeting.png";
import performance from "../assets/Dashboard-images/performance.png";

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const tabs = [
    { 
      key: "Dashboard", 
      title: "Dashboard", 
      icon: "📊", 
      image: dashboard, 
      tagline: "Real-time overview of your business.",
      description: "Get a comprehensive view of your financial health with interactive charts, key metrics, and real-time data visualization.",
      features: ["Live Financial Metrics", "Interactive Charts", "Custom Widgets", "Real-time Updates"]
    },
    { 
      key: "Reporting", 
      title: "Reporting", 
      icon: "📈", 
      image: reports, 
      tagline: "Generate powerful reports instantly.",
      description: "Create detailed financial reports with automated data collection, customizable templates, and export capabilities.",
      features: ["Automated Reports", "Custom Templates", "PDF Export", "Scheduled Delivery"]
    },
    { 
      key: "Forecasting", 
      title: "Forecasting", 
      icon: "🔮", 
      image: forecasting, 
      tagline: "See what's coming tomorrow.",
      description: "Predict future trends with AI-powered forecasting models, scenario analysis, and predictive analytics.",
      features: ["AI Predictions", "Scenario Analysis", "Trend Forecasting", "Risk Assessment"]
    },
    { 
      key: "Budgeting", 
      title: "Budgeting", 
      icon: "💰", 
      image: budgeting, 
      tagline: "Stay in control of expenses.",
      description: "Manage your budgets effectively with expense tracking, allocation tools, and variance analysis.",
      features: ["Expense Tracking", "Budget Allocation", "Variance Analysis", "Cost Optimization"]
    },
    { 
      key: "Performance", 
      title: "Performance", 
      icon: "🎯", 
      image: performance, 
      tagline: "Track key KPIs with ease.",
      description: "Monitor business performance with comprehensive KPI dashboards, goal tracking, and performance insights.",
      features: ["KPI Dashboards", "Goal Tracking", "Performance Metrics", "Insight Analytics"]
    }
  ];

  const handleBoxClick = (index) => {
    setActiveIndex(index);
  };

  const handleExploreClick = (tabKey) => {
    navigate(`/${tabKey.toLowerCase()}`);
  };

  const activeTab = tabs[activeIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-50 flex flex-col items-center justify-center p-6 py-12">
      {/* Header Section */}
      <div className="text-center mb-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4">
          Dashboard Features
        </h1>
        <p className="text-xl text-blue-950/80 max-w-2xl mx-auto leading-relaxed">
          Discover powerful tools to transform your financial management. 
          From real-time analytics to predictive forecasting, everything you need in one platform.
        </p>
      </div>

      {/* Carousel Section */}
      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-7xl gap-8">
        {/* Left Content - Feature Details */}
        {/* <div className="lg:w-1/5 space-y-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/60">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-4xl">{activeTab.icon}</div>
              <div>
                <h2 className="text-2xl font-bold text-blue-950">{activeTab.title}</h2>
                <p className="text-blue-950/70 text-lg">{activeTab.tagline}</p>
              </div>
            </div>
            
            <p className="text-blue-950/80 text-lg mb-6 leading-relaxed">
              {activeTab.description}
            </p>

            <div className="space-y-3">
              <h3 className="font-semibold text-blue-950 text-lg">Key Features:</h3>
              <div className="grid grid-cols-1 gap-2">
                {activeTab.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-blue-950/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleExploreClick(activeTab.key)}
              className="mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-blue-950 font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg border-2 border-transparent hover:border-yellow-600/30"
            >
              Explore {activeTab.title}
            </button>
          </div>
        </div> */}

        {/* Right Content - Carousel */}
        <div className="lg:w-5/5">
          <div className="box-area flex items-center justify-center w-full">
            {tabs.map((tab, index) => (
              <div
                key={tab.key}
                className={`box cursor-pointer transition-all duration-600 ease-in-out ${
                  activeIndex === index 
                    ? 'w-[400px] lg:w-[700px]' 
                    : 'w-[70px] lg:w-[100px]'
                } h-[330px] mr-4 lg:mr-5 overflow-hidden rounded-2xl relative last:mr-0 group`}
                onClick={() => handleBoxClick(index)}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/10 to-transparent z-10"></div>
                
                {/* Image */}
                <img 
                  src={tab.image} 
                  alt={tab.title}
                  className="w-full bg-blue-950/10 h-full object-cover transition-transform duration-700 group-hover:object-contain group-hover:scale-100"
                />
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center absolute bottom-6 left-4 z-20 transition-all duration-300 ${
                  activeIndex === index ? 'scale-110' : 'scale-100'
                }`}>
                  <span className="text-2xl">{tab.icon}</span>
                </div>
                
                {/* Title */}
                <h2 className={`absolute bottom-16 left-20 font-poppins text-2xl text-white font-bold transition-all duration-300 z-20 ${
                  activeIndex === index ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  {tab.title}
                </h2>
                
                {/* Tagline */}
                <p className={`absolute bottom-8 left-20 font-poppins text-lg text-white/90 font-normal transition-all duration-300 z-20 ${
                  activeIndex === index ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  {tab.tagline}
                </p>

                {/* Indicator */}
                <div className={`absolute top-4 right-4 w-3 h-3 rounded-full border-2 border-white z-20 transition-all duration-300 ${
                  activeIndex === index ? 'bg-yellow-400 scale-125' : 'bg-transparent'
                }`}></div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-6">
            {tabs.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex 
                    ? 'bg-yellow-400 w-8' 
                    : 'bg-blue-950/30 hover:bg-blue-950/50'
                }`}
                aria-label={`Show ${tabs[index].title}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12 max-w-2xl">
        <h3 className="text-2xl font-bold text-blue-950 mb-4">
          Ready to Transform Your Financial Management?
        </h3>
        <p className="text-blue-950/70 text-lg mb-6">
          Join thousands of businesses already using our platform to drive growth and efficiency.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/demo")}
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Request Demo
          </button>
          <button
            onClick={() => navigate("/pricing")}
            className="border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            View Pricing
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;