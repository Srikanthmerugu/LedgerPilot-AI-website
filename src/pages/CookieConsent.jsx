import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookiesAccepted");
    if (!accepted) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setIsVisible(false);
    toast.success("You accepted cookies 🍪", { position: "bottom-right" });
  };

  const handleDecline = () => {
    localStorage.setItem("cookiesAccepted", "false");
    toast.info("You declined cookies ❌", { position: "bottom-right" });
    // Keep it visible until accepted
    setIsVisible(true);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 300, opacity: 0, scale: 0.8 }}
          animate={{ x: 0, opacity: 1, scale: 1 }}
          exit={{ x: 300, opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 120, damping: 15 }}
          className="fixed bottom-6 right-6 w-80 bg-sky-900 shadow-2xl rounded-2xl p-5 border border-gray-200 z-50"
        >
          <div className="flex flex-col gap-3">
            <motion.p
              className="text-gray-50 text-sm leading-relaxed"
              animate={{ opacity: [1, 0.6, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              We use cookies to improve your experience, analyze traffic, and
              personalize content.{" "}
              <a
                href="/privacy-policy"
                className="text-sky-300 font-medium underline"
              >
                Learn more
              </a>
            </motion.p>

            <div className="flex justify-end gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDecline}
                className="rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 px-4 py-2 text-sm shadow-sm transition"
              >
                Decline
              </motion.button>
              <motion.button
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "#0284c7",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAccept}
                className="rounded-xl bg-sky-600 text-white px-4 py-2 text-sm shadow-lg"
              >
                Accept
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
