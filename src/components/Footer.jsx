import { Link, useNavigate } from "react-router-dom";
import { FiPhone, FiMail, FiMessageSquare, FiLinkedin, FiTwitter, FiYoutube, FiFacebook, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const Footer = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleNavigate = () => {
    navigate('/contact');
  };

  const socialLinks = [
    { icon: <FiLinkedin />, name: "LinkedIn", color: "from-yellow-400 to-yellow-500", url: "#" },
    { icon: <FiTwitter />, name: "Twitter", color: "from-yellow-400 to-yellow-500", url: "#" },
    { icon: <FiYoutube />, name: "YouTube", color: "from-yellow-400 to-yellow-500", url: "#" },
    { icon: <FiFacebook />, name: "Facebook", color: "from-yellow-400 to-yellow-500", url: "#" },
  ];

  const platformLinks = [
    { name: "Platform Overview", path: "/all-service" },
    { name: "Finance", path: "/finance" },
    { name: "HR Planning", path: "/hr" },
    { name: "Sales Planning", path: "/sales" },
  ];

  const companyLinks = [
    { name: "About Us", path: "/about" },
    { name: "Pricing", path: "/pricings" },
    { name: "Blog & Insights", path: "/blogs" },
    { name: "Contact Us", path: "/contact" },
  ];

  const supportLinks = [
    { name: "Help Center", path: "/contact" },
    { name: "Request a Demo", path: "/contact" },
    { name: "Documentation", path: "/docs" },
  ];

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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 border-t border-yellow-400/20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(90deg,transparent_24px,theme(colors.yellow.400/20)_25px,theme(colors.yellow.400/20)_26px,transparent_27px,transparent_74px,theme(colors.yellow.400/20)_75px,theme(colors.yellow.400/20)_76px,transparent_77px),linear-gradient(0deg,transparent_24px,theme(colors.yellow.400/20)_25px,theme(colors.yellow.400/20)_26px,transparent_27px,transparent_74px,theme(colors.yellow.400/20)_75px,theme(colors.yellow.400/20)_76px,transparent_77px)] bg-[size:100px_100px]" />
        
        {/* Floating Orbs */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-yellow-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-gradient-to-r from-blue-700/20 to-blue-800/20 rounded-full blur-3xl"
        />

        {/* Animated Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-6 pt-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16"
          >
            {/* Brand Column */}
            <motion.div variants={itemVariants} className="lg:col-span-4">
              <div className="mb-6">
                <motion.h1 
                  whileHover={{ scale: 1.02 }}
                  className="font-bold text-3xl bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent mb-4"
                >
                  LedgerAI
                </motion.h1>
                <p className="text-blue-100 leading-relaxed mb-6 max-w-md">
                  Transforming financial intelligence with AI-powered insights. 
                  Empowering businesses to make data-driven decisions with confidence and precision.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-blue-100">
                  <FiMapPin className="text-yellow-400 flex-shrink-0" />
                  <span className="text-sm">New York, NY 10001, United States</span>
                </div>
                <a href="tel:6467324328" className="flex items-center gap-3 text-blue-100 hover:text-white transition-colors group">
                  <FiPhone className="text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">646 732 4328</span>
                </a>
                <a href="mailto:info@LedgerAI.com" className="flex items-center gap-3 text-blue-100 hover:text-white transition-colors group">
                  <FiMail className="text-yellow-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">info@LedgerAI.com</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 rounded-xl bg-gradient-to-r ${social.color} flex items-center justify-center text-blue-950 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group`}
                  >
                    <div className="absolute inset-0 bg-white/30 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
                    <span className="relative z-10">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Platform Links */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h3 className="text-white font-semibold mb-6 text-lg relative inline-block">
                Platform
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-300"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </h3>
              <ul className="space-y-3">
                {platformLinks.map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link
                      to={link.path}
                      className="text-blue-200 hover:text-yellow-300 transition-all duration-300 flex items-center gap-1 group text-sm"
                    >
                      {link.name}
                      <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-yellow-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Company Links */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h3 className="text-white font-semibold mb-6 text-lg relative inline-block">
                Company
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-300"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                />
              </h3>
              <ul className="space-y-3">
                {companyLinks.map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link
                      to={link.path}
                      className="text-blue-200 hover:text-yellow-300 transition-all duration-300 flex items-center gap-1 group text-sm"
                    >
                      {link.name}
                      <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-yellow-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support Links */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <h3 className="text-white font-semibold mb-6 text-lg relative inline-block">
                Support
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-300"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                />
              </h3>
              <ul className="space-y-3">
                {supportLinks.map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link
                      to={link.path}
                      className="text-blue-200 hover:text-yellow-300 transition-all duration-300 flex items-center gap-1 group text-sm"
                    >
                      {link.name}
                      <FiArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-yellow-400" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* CTA Column */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-yellow-400/20">
                <h3 className="text-white font-semibold mb-3 text-md">Ready to Start?</h3>
                <p className="text-blue-200 text-sm mb-4">
                  See how LedgerAI can transform your financial planning
                </p>
                <motion.button
                  onClick={handleNavigate}
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(250, 204, 21, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-blue-950 font-semibold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  {/* <FiMessageSquare className="group-hover:scale-110 text-shadow-md transition-transform" /> */}
                  Request Demo
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="pt-8 border-t border-yellow-400/20"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-blue-200 text-sm text-center md:text-left">
                © 2025 LedgerAI. All rights reserved. 
                <span className="text-yellow-400 ml-1">Transforming financial intelligence.</span>
              </p>
              
              <div className="flex gap-6">
                <Link 
                  to="/privacy-policy" 
                  className="text-blue-200 hover:text-yellow-300 transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
                <Link 
                  to="/terms&conditions" 
                  className="text-blue-200 hover:text-yellow-300 transition-colors text-sm"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-blue-950 shadow-2xl z-50"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: "spring" }}
      >
        <motion.span
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ↑
        </motion.span>
      </motion.button>
    </footer>
  );
};

export default Footer;