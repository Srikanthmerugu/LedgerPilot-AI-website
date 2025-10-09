import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import DemoVideo from "../assets/Dashboard-images/fpna-demo.mp4";

export default function DemoModal({ isOpen, onClose }) {
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef(null);
  const navigate = useNavigate();

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  const handleContactClick = () => {
    onClose(); // Close the modal first
    navigate("/contact"); // Then navigate to contact page
  };

  // Reset video state when modal opens/closes
  React.useEffect(() => {
    if (!isOpen) {
      setVideoEnded(false);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
      }
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Modal Content */}
          <motion.div
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute bg-sky-900 text-white border-2 border-white rounded-full top-2 right-2 p-2 hover:text-red-500 transition z-10"
            >
              <FiX className="w-6 h-6" />
            </button>

            {/* Video Container */}
            <div className="aspect-video w-full relative">
              {/* Video Element */}
              <video
                ref={videoRef}
                className="w-full h-full"
                onEnded={handleVideoEnd}
                controls
                autoPlay
              >
                <source src={DemoVideo} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              {/* Contact Us Button - Shown when video ends */}
              <AnimatePresence>
                {videoEnded && (
                  <motion.div
                    className="absolute inset-0 bg-black/50 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.button
                      onClick={handleContactClick}
                      className="bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-full text-lg shadow-lg transform transition-all duration-300 hover:scale-105"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Contact Us
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}