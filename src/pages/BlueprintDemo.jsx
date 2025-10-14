import React from "react";
import architech from "../assets/Dashboard-images/archtechture-image.png";
import airobot from "../assets/Dashboard-images/architecAI.gif";


const BlueprintDemo = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-8 sm:mb-12 lg:mb-16 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4 lg:mb-6">
          Intelligent Financial Analytics Platform
        </h1>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Transform your financial data into actionable insights with our
          AI-powered analytics engine. Connect all your data sources and get
          real-time forecasting, advanced reporting, and intelligent business
          insights.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* AI Demo Card */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex">
            <div className="group bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl sm:rounded-3xl p-0.5 sm:p-1 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 w-full flex flex-col">
              <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 flex-1 flex flex-col">
                {/* Card Header */}
                <div className="text-center mb-4 sm:mb-6">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1 sm:mb-2">
                    AI-Powered Intelligence
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                    See how our AI transforms raw data into strategic insights
                  </p>
                </div>

                {/* Image Container */}
                <div className="relative rounded-xl overflow-hidden shadow-lg flex-1 min-h-[200px]">
                  <img 
                    src={airobot} 
                    alt="AI Analytics Demo" 
                    className="w-full h-full object-cover"
                  />
                  {/* Optional play overlay for video */}
                  {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
                    <button className="opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all duration-300 w-12 h-12 sm:w-14 sm:h-14 bg-white bg-opacity-90 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div> */}
                </div>
              </div>
            </div>
          </div>

          {/* Architecture Section */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex">
            <div className="group bg-gradient-to-br from-blue-400 to-blue-700 rounded-2xl sm:rounded-3xl p-0.5 sm:p-1 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 w-full flex flex-col">
              <div className="bg-white rounded-xl sm:rounded-2xl  flex-1 flex flex-col">
                {/* Section Header */}
                <div className="text-center  sm:mb-6">
                  <div className="flex items-center justify-center mb-2 sm:mb-3 mt-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800 ">
                      System Architecture Overview
                    </h3>
                    <div className="w-2 h-2 bg-blue-600 rounded-full ml-2"></div>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                    Scalable, secure, and efficient infrastructure designed for enterprise-grade performance
                  </p>
                </div>

                {/* Architecture Image */}
                <div className="relative rounded-xl overflow-hidden bg-gray-50  flex-1 flex items-center justify-center min-h-[300px]">
                  <img 
                    src={architech} 
                    alt="System Architecture Diagram" 
                    className="w-full h-auto max-h-[400px] object-contain rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {/* <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl sm:rounded-2xl p-6 sm:p-8 text-white">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-blue-100 text-sm sm:text-base mb-6 max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied clients who have transformed their
              vision into reality with our architectural expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button className="px-6 py-3 sm:px-8 sm:py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-200 flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                Schedule Consultation
              </button>
              <button className="px-6 py-3 sm:px-8 sm:py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-all duration-200 flex items-center justify-center hover:border-blue-200">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Watch Demo
              </button>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default BlueprintDemo;