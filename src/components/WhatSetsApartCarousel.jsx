import React, { useState, useEffect, useCallback } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const WhatSetsApartCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  
  const whatSetsApart = [
    { 
      id: 1, 
      title: "All-in-One Business Planning", 
      icon: "🧩", 
      color: "bg-blue-100 text-blue-600",
      description: "Comprehensive planning tools for all your business needs in one platform."
    },
    { 
      id: 2, 
      title: "AI That Thinks Like You", 
      icon: "🤖", 
      color: "bg-purple-100 text-purple-600",
      description: "Our AI adapts to your thinking patterns and business logic."
    },
    { 
      id: 3, 
      title: "Conversational Insights", 
      icon: "💬", 
      color: "bg-pink-100 text-pink-600",
      description: "Get actionable insights through natural language conversations."
    },
    { 
      id: 4, 
      title: "Real-time Collaboration", 
      icon: "👥", 
      color: "bg-amber-100 text-amber-600",
      description: "Work with your team simultaneously from anywhere in the world."
    },
    { 
      id: 5, 
      title: "Cloud Security", 
      icon: "🔒", 
      color: "bg-green-100 text-green-600",
      description: "Enterprise-grade security for your sensitive financial data."
    },
    { 
      id: 6, 
      title: "Advanced Analytics", 
      icon: "📊", 
      color: "bg-red-100 text-red-600",
      description: "Deep dive into your data with powerful visualization tools."
    }
  ];

  // Calculate items per view based on screen size
  const updateItemsPerView = useCallback(() => {
    if (window.innerWidth <= 640) {
      setItemsPerView(1);
    } else if (window.innerWidth <= 1024) {
      setItemsPerView(2);
    } else {
      setItemsPerView(2);
    }
  }, []);

  useEffect(() => {
    updateItemsPerView();
    window.addEventListener('resize', updateItemsPerView);
    
    return () => {
      window.removeEventListener('resize', updateItemsPerView);
    };
  }, [updateItemsPerView]);

  const totalSlides = Math.ceil(whatSetsApart.length / itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === totalSlides - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? totalSlides - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(interval);
  }, [currentIndex, itemsPerView]);

  return (
    <div className="mb-12 py-10 bg-gradient-to-r from-sky-800 to-blue-900 rounded-xl shadow-xl">
      <h2 className="text-4xl font-bold text-white text-center mb-2 font-sans">
        What Sets Us Apart
      </h2>
      <p className="text-slate-100 text-center mb-8 max-w-xl mx-auto font-sans text-xl">
        Discover the unique advantages that make LedgerAI the preferred choice for financial professionals
      </p>
      
      <div className="relative px-4 max-w-6xl mx-auto">
        {/* Carousel container */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
          >
            {whatSetsApart.map((item) => (
              <div 
                key={item.id} 
                className="px-3 py-2 flex-shrink-0"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <div className="bg-white items-center flex gap-4 h-full rounded-2xl p-6 shadow-lg border border-slate-200 transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4 ${item.color}`}>
                    {item.icon}
                  </div>
                  <div>
                     <h3 className="text-xl font-semibold text-sky-800 font-sans mb-">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 font-sans flex-grow">
                    {item.description}
                  </p>
                 
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Navigation arrows */}
        <button 
          onClick={prevSlide}
          className="absolute   left-0 top-20 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-sky-900 text-xl shadow-lg transition-all duration-300 hover:bg-sky-700 hover:scale-110"
        >
          <FaChevronLeft />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-0 top-20 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-sky-900 text-xl shadow-lg transition-all duration-300 hover:bg-sky-700 hover:scale-110"
        >
          <FaChevronRight />
        </button>
        
        {/* Dots indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-white scale-125' : 'bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatSetsApartCarousel;