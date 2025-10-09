import { Link, useNavigate } from "react-router-dom";
import { FiPhone, FiMail, FiMessageSquare, FiLinkedin, FiTwitter, FiYoutube, FiFacebook } from "react-icons/fi";
import { motion } from "framer-motion";
import logo from "../assets/Dashboard-images/maiLogo.png";

const Footer = () => {

  const navigate = useNavigate()

  const handleNavigate = () =>{
    navigate('/contact')
  }






  return (
    <footer className="relative overflow-hidden border-t border-sky-100">
      {/* Animated background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Animated gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-white to-blue-50 animate-gradient bg-[length:300%_300%]" />
        {/* Dot grid with radial mask for softness */}
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(theme(colors.sky.300)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        {/* Floating SVG blobs */}
        <motion.svg
          className="absolute -top-20 -right-10 w-[28rem] h-[28rem] opacity-30"
          viewBox="0 0 600 600"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />{/* sky-400 */}
              <stop offset="100%" stopColor="#3b82f6" />{/* blue-500 */}
            </linearGradient>
          </defs>
          <path
            d="M421.5 321.5Q389 393 321.5 432.5T193.5 424Q119 379 98.5 300T141 169.5Q195 113 280 96.5T430 157q42 64 -8.5 164.5Z"
            fill="url(#g1)"
          />
        </motion.svg>
        <motion.svg
          className="absolute -bottom-28 -left-10 w-[22rem] h-[22rem] opacity-25"
          viewBox="0 0 600 600"
          animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <defs>
            <linearGradient id="g2" x1="0" x2="1" y1="1" y2="0">
              <stop offset="0%" stopColor="#93c5fd" />{/* blue-300 */}
              <stop offset="100%" stopColor="#bae6fd" />{/* sky-200 */}
            </linearGradient>
          </defs>
          <path
            d="M470 350Q450 430 370 470T210 455Q132 420 110 345t35-165Q198 110 295 95.5T470 180q30 70 0 170Z"
            fill="url(#g2)"
          />
        </motion.svg>

        {/* Soft sparkles */}
        <div className="absolute inset-0">
          {[...Array(16)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.8)]"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -8, 0] }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative px-5 pt-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap -mx-4">
            {/* Brand Column */}
            <div className="w-full lg:w-1/4 md:w-1/2 px-4 mb-8">
              <div className="h-full">
                <div className="mb-6">
                  <Link to="/">
                    <img src={logo} alt="LedgerAI" className="max-w-[180px] drop-shadow-md" />
                  </Link>
                </div>
                <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                  AI-powered financial planning and analysis platform transforming how businesses forecast, budget, and make data-driven decisions.
                </p>

                {/* Social Links */}
                <div className="mb-6">
                  <span className="block mb-3 font-semibold text-sm text-slate-900">Follow Us:</span>
                  <div className="flex gap-3">
                    {[
                      { icon: <FiLinkedin />, bg: "#0A66C2", url: "#" },
                      { icon: <FiTwitter />, bg: "#1DA1F2", url: "#" },
                      { icon: <FiYoutube />, bg: "#FF0000", url: "#" },
                      { icon: <FiFacebook />, bg: "#4267B2", url: "#" },
                    ].map((s, idx) => (
                      <a
                        key={idx}
                        href={s.url}
                        className="flex items-center justify-center w-10 h-10 rounded-full text-white text-lg transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
                        style={{ background: `linear-gradient(135deg, ${s.bg}, ${s.bg}99)` }}
                        aria-label="social link"
                      >
                        {s.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Platform Column */}
            <div className="w-full lg:w-1/6 md:w-1/4 px-4 mb-8">
              <div className="h-full">
                <h3 className="text-lg font-bold text-slate-900 mb-5 pb-3 relative">
                  Platform
                  <span className="absolute bottom-0 left-0 w-7 h-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded-full" />
                </h3>
                <ul className="space-y-2">
                  {[
                    { name: "Platform Overview", path: "/all-service" },
                    { name: "Finance", path: "/finance" },
                    { name: "HR Planning", path: "/hr" },
                    { name: "Sales Planning", path: "/sales" },
                  ].map((item, index) => (
                    <li key={index}>
                      <Link
                        to={item.path}
                        className="text-slate-600 text-sm block py-2 transition-all duration-200 hover:text-sky-700 hover:pl-2"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Company Column */}
            <div className="w-full lg:w-1/6 md:w-1/4 px-4 mb-8">
              <div className="h-full">
                <h3 className="text-lg font-bold text-slate-900 mb-5 pb-3 relative">
                  Company
                  <span className="absolute bottom-0 left-0 w-7 h-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded-full" />
                </h3>
                <ul className="space-y-2">
                  {[
                    { name: "About Us", path: "/about" },
                    {name: "Pricing" , path: "/pricings"},
                    { name: "Blog & Insights", path: "/blogs" },
                    { name: "Contact Us", path: "/contact" },
                  ].map((item, index) => (
                    <li key={index}>
                      <Link
                        to={item.path}
                        className="text-slate-600 text-sm block py-2 transition-all duration-200 hover:text-sky-700 hover:pl-2"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Support Column */}
            <div className="w-full lg:w-1/6 md:w-1/4 px-4 mb-8">
              <div className="h-full">
                <h3 className="text-lg font-bold text-slate-900 mb-5 pb-3 relative">
                  Support
                  <span className="absolute bottom-0 left-0 w-7 h-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded-full" />
                </h3>
                <ul className="space-y-2">
                  {[
                    { name: "Help Center", path: "/contact" },
                    { name: "Request a Demo", path: "/contact" },
                  ].map((item, index) => (
                    <li key={index}>
                      <Link
                        to={item.path}
                        className="text-slate-600 text-sm block py-2 transition-all duration-200 hover:text-sky-700 hover:pl-2"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Column */}
            <div className="w-full lg:w-1/4 md:w-1/2 px-4 mb-8">
              <div className="h-full">
                <h3 className="text-lg font-bold text-slate-900 mb-5 pb-3 relative">
                  Contact
                  <span className="absolute bottom-0 left-0 w-7 h-1 bg-gradient-to-r from-sky-600 to-blue-600 rounded-full" />
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center p-3 rounded-xl bg-white/70 backdrop-blur border border-sky-100">
                    <div className="bg-sky-100 p-2 rounded-full mr-3">
                      <FiPhone size={18} className="text-sky-700" />
                    </div>
                    <a href="tel:6467324328" className="text-slate-900 text-sm font-medium no-underline">
                      646 732 4328
                    </a>
                  </div>

                  <div className="flex items-center p-3 rounded-xl bg-white/70 backdrop-blur border border-sky-100">
                    <div className="bg-sky-100 p-2 rounded-full mr-3">
                      <FiMail size={18} className="text-sky-700" />
                    </div>
                    <a href="mailto:info@LedgerAI.com" className="text-slate-900 text-sm font-medium no-underline">
                      info@LedgerAI.com
                    </a>
                  </div>
                </div>

                {/* Demo Button */}
                <div className="mt-6">
                  <button
                  onClick={handleNavigate}
                      className="w-full flex items-center justify-center py-3 font-semibold text-white rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-gradient-to-r from-sky-600 to-blue-700"
                  >
                    <FiMessageSquare className="mr-2" />
                    Request Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 bg-gradient-to-r from-slate-50 to-slate-100 py-4 border-t border-slate-200/80">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-sm text-center text-slate-600">All Copyright © 2025 <span className="text-sky-900">LedgerAI</span>. All Rights Reserved</p>
              <div className="flex gap-4 mt-2 md:mt-0">
                {/* {["Terms & Conditions", "Privacy Policy"].map((item, index) => ( */}
                  <Link to="/privacy-policy" className="text-slate-600 text-sm no-underline transition-colors hover:text-sky-700">
                    Privacy Policy
                  </Link>
                  <Link to="/terms&conditions" className="text-slate-600 text-sm no-underline transition-colors hover:text-sky-700">
                    Terms & Conditions
                  </Link>
                {/* ))} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


