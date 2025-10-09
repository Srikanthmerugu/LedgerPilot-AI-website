import { useState, useEffect } from "react";
import {
  FiTrendingUp,
  FiUsers,
  FiGitBranch,
  FiFile,
  FiCloud,
  FiCpu,
} from "react-icons/fi";
// import heroImg from "../assets/Dashboard-images/Highlights.jpg"; 
import heroImg from "../assets/Dashboard-images/ai-center.jpg"; 

const Highlights = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Trigger animations when component mounts
    setIsVisible(true);
    
    // Set up intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );
    
    // Observe all feature cards
    document.querySelectorAll(".feature-card").forEach((card) => {
      observer.observe(card);
    });
    
    return () => observer.disconnect();
  }, []);

  const items = [
    {
      icon: <FiTrendingUp className="text-xl" />,
      title: "AI-Powered Forecasting",
      desc: "Predict market trends with precision using AI-driven insights.",
      gradient: "from-sky-500 to-blue-600",
    },
    {
      icon: <FiUsers className="text-xl" />,
      title: "Real-Time Collaboration",
      desc: "Work seamlessly with your team using live updates and comments.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: <FiGitBranch className="text-xl" />,
      title: "Scenario Modeling",
      desc: "Simulate multiple strategies and evaluate potential outcomes.",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: <FiFile className="text-xl" />,
      title: "Excel Integration",
      desc: "Connect directly with Excel while leveraging analytics power.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: <FiCloud className="text-xl" />,
      title: "Cloud Security",
      desc: "Enterprise-grade security keeps your data safe and compliant.",
      gradient: "from-indigo-500 to-sky-600",
    },
    {
      icon: <FiCpu className="text-xl" />,
      title: "Advanced Analytics",
      desc: "Unlock deep insights with machine learning and predictive models.",
      gradient: "from-teal-500 to-cyan-500",
    },
  ];

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 py-10 overflow-hidden">
      {/* Animated background elements */}
      {/* <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-r from-sky-400/10 to-blue-600/10 transform -skew-y-3 -translate-y-24"></div>
      <div className="absolute bottom-0 right-0 w-full h-72 bg-gradient-to-l from-purple-400/10 to-pink-600/10 transform skew-y-3 translate-y-24"></div> */}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl text-sky-900 md:text-4xl font-bold text-center mb-3">
            Powerful{" "}
            <span className="bg-gradient-to-r from-sky-800 to-sky-900 bg-clip-text text-transparent animate-gradient-x">
              Features
            </span>
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Discover how our platform empowers your business with intelligent,
            secure, and collaborative tools.
          </p>
        </div>

      <div className="flex flex-col lg:flex-row items-stretch md:gap-16 gap-4 px-6">
  {/* Left Side - Image / Illustration */}
  <div className="lg:w-1/2 flex justify-center h-full">
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Animated gradient background */}
      <div className="absolute -inset-6 bg-gradient-to-r from-sky-400 to-blue-600 rounded-3xl blur-3xl opacity-20 animate-pulse-slow"></div>
      
      {/* Floating animation for the image */}
      <div className="relative z-10 py-3 rounded-2xl shadow-2xl animate-float w-85 h-full">
        <img
          src={heroImg}
          alt="Tech Dashboard"
          className="w-80 mx-auto h-full object-cover rounded-2xl transform hover:scale-105 transition-all duration-700"
        />
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-bounce-slow"></div>
      <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full blur-xl opacity-30 animate-ping-slow"></div>
    </div>
  </div>

  {/* Right Side - Content */}
  <div className="lg:w-1/2 flex flex-col justify-center">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="feature-card opacity-0 p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] group relative overflow-hidden"
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          {/* Hover gradient effect */}
          <div
            className={`absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10`}
          ></div>

          {/* Icon */}
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r ${item.gradient} text-white mb-3 group-hover:scale-110 transition-transform duration-300 relative overflow-hidden`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            {item.icon}
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-800 group-hover:to-gray-600 transition-all duration-300">
            {item.title}
          </h3>
          <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</div>

      </div>

      {/* Add custom animation keyframes in style tag since Tailwind doesn't have all by default */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
        @keyframes pingSlow {
          0% { transform: scale(1); opacity: 0.3; }
          75%, 100% { transform: scale(2); opacity: 0; }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        .animate-pulse-slow {
          animation: pulseSlow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animate-ping-slow {
          animation: pingSlow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .animate-bounce-slow {
          animation: bounceSlow 4s infinite;
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
};

export default Highlights;