// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiPhone, FiChevronDown, FiChevronRight, FiChevronUp, FiMail } from 'react-icons/fi';
import { useNavigate, Link } from 'react-router-dom';
import maiLogo from '../assets/Dashboard-images/maiLogo.png';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/contact');
    setMobileMenuOpen(false);
  };
  
  const handleNavigate2 = () => {
    navigate('/login');
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (dropdown) => {
    setActiveDropdown(dropdown === activeDropdown ? null : dropdown);
    setActiveSubDropdown(null);
  };

  const toggleSubDropdown = (subDropdown) => {
    setActiveSubDropdown(subDropdown === activeSubDropdown ? null : subDropdown);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricings" },
    { 
      name: "Services", 
      path: null,
      dropdown: [
        { name: "ALL Service", path: "/all-service" },
        { name: "Finance", path: "/finance" },
        { name: "HR", path: "/hr" },
        { name: "Sales", path: "/sales" },
        // { name: "Business Executives", path: "/business-executives" },
        // { name: "Business Executives", path: "/#" },
      ]
    },
    { name: "Blog", path: "/blogs" },
  ];

  return (
    <header className={`fixed top-0  w-full z-50 transition-all duration-500 ${
      scrolled ? "bg-white shadow-lg py-2" : "bg-blue-50/80 backdrop-blur-sm py-4"
    }`}>
      {/* Top accent bar */}
      {/* <div className="w-full h-1 bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600"></div> */}
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <Link to="/" className={`${scrolled ? "w-35 md:w-32" : "w-34 md:w-36"} transition-all duration-500`}>
              {/* <img 
                src={maiLogo}
                alt="MAI Logo"
                className="w-full h-auto"
              /> */}
              {/* company logo text "LedgerAI"*/}
              <h1 className={`font-bold text-2xl md:text-3xl ${scrolled ? "text-blue-800" : "text-blue-900"} transition-all duration-500`}>
                LedgerAI
              </h1>

              
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="relative"
                onHoverStart={() => item.path === null && setActiveDropdown(item.name)}
                onHoverEnd={() => item.path === null && setActiveDropdown(null)}
              >
                {item.path ? (
                  <Link
                    to={item.path}
                    className={`font-medium px-4 py-2 rounded-lg transition-all relative group ${
                      scrolled 
                        ? "text-blue-800 hover:text-blue-600 hover:bg-blue-100" 
                        : "text-blue-800 hover:text-blue-600 hover:bg-white/50"
                    }`}
                  >
                    {item.name}
                    <motion.span 
                        className="absolute bottom-0 left-1/2 h-0.5 bg-blue-500"
                        initial={{ width: 0, x: "-50%" }}
                        animate={{ 
                          width: activeDropdown === item.name ? "70%" : "0%",
                          x: "-50%",
                          transition: { duration: 0.3 }
                        }}
                      />
                    
                  </Link>
                ) : (
                  <div className="relative">
                    <button
                      onClick={() => toggleDropdown(item.name)}
                      className={`font-medium px-4 py-2 rounded-lg transition-all flex items-center gap-1 relative group ${
                        scrolled 
                          ? "text-blue-800 hover:text-blue-600 hover:bg-blue-100" 
                          : "text-blue-800 hover:text-blue-600 hover:bg-white/50"
                      }`}
                    >
                      {item.name}
                      <FiChevronDown className={`transition-transform ${
                        activeDropdown === item.name ? "transform rotate-180" : ""
                      }`} />
                      <motion.span 
                        className="absolute bottom-0 left-1/2 h-0.5 bg-blue-500"
                        initial={{ width: 0, x: "-50%" }}
                        animate={{ 
                          width: activeDropdown === item.name ? "70%" : "0%",
                          x: "-50%",
                          transition: { duration: 0.3 }
                        }}
                      />
                    </button>

                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 mt-2 w-56 rounded-xl shadow-lg py-2 bg-white border border-blue-100"
                          onHoverStart={() => setActiveDropdown(item.name)}
                          onHoverEnd={() => setActiveDropdown(null)}
                        >
                          {item.dropdown.map((dropdownItem, idx) => (
                            <Link
                              key={dropdownItem.name}
                              to={dropdownItem.path}
                              className="block px-4 py-3 text-blue-800 hover:bg-blue-50 hover:text-blue-600 transition-all relative group"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <div className="flex items-center">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-3 group-hover:bg-blue-500 transition-colors"></div>
                                {dropdownItem.name}
                              </div>
                              <motion.span 
                                className="absolute left-0 bottom-0 h-0.5 bg-blue-400"
                                initial={{ width: 0 }}
                                whileHover={{ width: "100%", transition: { duration: 0.3 } }}
                              />
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            ))}
            
            <motion.div 
              className="ml-4 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.a
                href="tel:+16467324328"
                               class="relative flex gap-2 items-center px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-lg overflow-hidden group">
    <span class="absolute left-0 top-0 w-0 h-full bg-yellow-500 transition-all duration-300 group-hover:w-full -z-10"></span>

              
              
                <FiPhone className="text-blue-950" />
                <span className='text-blue-950'>646 732 4328</span>
              </motion.a>
              
              {/* <motion.button 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  scrolled 
                    ? "bg-blue-600 text-white hover:bg-blue-700" 
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNavigate}
              >
                Contact Us
              </motion.button> */}


               <button
                onClick={handleNavigate}
 class="relative px-8 py-3 border-2 border-yellow-500 text-white font-semibold rounded-lg overflow-hidden group">
  <span class="absolute inset-0 w-full h-full bg-yellow-500 transition-all duration-300 group-hover:w-0"></span>
    <span class="relative group-hover:text-blue-950 transition-colors duration-300">Contact Us</span>
  </button>
               {/* <button
                onClick={handleNavigate}
               class="relative px-8 py-3 border-2 border-yellow-500 text-yellow-500 font-semibold rounded-lg overflow-hidden group">
    <span class="absolute left-0 top-0 w-0 h-full bg-yellow-500 transition-all duration-300 group-hover:w-full -z-10"></span>
    <span class="relative group-hover:text-white transition-colors duration-300">Contact Us</span>
  </button> */}
              
              {/* <motion.button 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all border ${
                  scrolled 
                    ? "border-blue-300 text-blue-700 hover:bg-blue-50" 
                    : "border-blue-300 text-blue-700 hover:bg-white"
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNavigate2}
              >
                Login
              </motion.button> */}
            </motion.div>
          </nav>
          
          {/* Mobile Menu Button */}
          <motion.button 
            className={`lg:hidden p-2 rounded-lg ${
              scrolled 
                ? "text-blue-700 hover:bg-blue-100" 
                : "text-blue-700 hover:bg-white/30"
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>
      
     {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="lg:hidden absolute overflow-scroll max-h-svh top-full left-0 w-full bg-gradient-to-b from-blue-50 to-blue-200 shadow-xl"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <div key={item.name}>
                    {item.path ? (
                      <Link
                        to={item.path}
                        className="font-medium bg-white border-l-blue-700 border-l-4 text-blue-900 hover:text-blue-600 px-4 py-3 rounded-lg hover:bg-blue-50 transition flex items-center"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.name}
                        <motion.span 
                          className="ml-auto h-0.5 w-4 bg-amber-500"
                          initial={{ scaleX: 0 }}
                          whileHover={{ scaleX: 1, originX: 0 }}
                        />
                      </Link>
                    ) : (
                      <div className="flex flex-col">
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className="font-medium bg-white mb-3 border-l-blue-700 border-l-4 text-blue-900 hover:text-blue-600 px-4 py-3 rounded-lg hover:bg-blue-50 transition flex items-center justify-between"
                        >
                          {item.name}
                          {activeDropdown === item.name ? <FiChevronUp /> : <FiChevronDown />}
                        </button>
                        
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-6 overflow-hidden"
                            >
                              {item.dropdown.map((dropdownItem) => (
                                <div key={dropdownItem.name} className="flex flex-col">
                                  {dropdownItem.subItems ? (
                                    <>
                                      <button
                                        onClick={() => toggleSubDropdown(dropdownItem.name)}
                                        className="text-left px-4 py-2 text-blue-800 hover:bg-blue-50 flex items-center justify-between"
                                      >
                                        {dropdownItem.name}
                                        <FiChevronRight className={`text-blue-500 transition-transform ${
                                          activeSubDropdown === dropdownItem.name ? "transform rotate-90" : ""
                                        }`} />
                                      </button>
                                      
                                      <AnimatePresence>
                                        {activeSubDropdown === dropdownItem.name && (
                                          <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="pl-4"
                                          >
                                            {dropdownItem.subItems.map((subItem) => (
                                              <Link
                                                key={subItem.name}
                                                to={subItem.path}
                                                className="block px-4 py-2 text-sm text-blue-700 hover:bg-blue-50 transition flex items-center"
                                                onClick={() => {
                                                  setMobileMenuOpen(false);
                                                  setActiveDropdown(null);
                                                  setActiveSubDropdown(null);
                                                }}
                                              >
                                                {subItem.name}
                                                <motion.span 
                                                  className="ml-auto h-0.5 w-3 bg-amber-400"
                                                  initial={{ scaleX: 0 }}
                                                  whileHover={{ scaleX: 1, originX: 0 }}
                                                />
                                              </Link>
                                            ))}
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </>
                                  ) : (
                                    <Link
                                      to={dropdownItem.path}
                                      className="block px-4 py-2 bg-white rounded-md m-1 text-blue-800 hover:bg-blue-50 transition flex items-center"
                                      onClick={() => {
                                        setMobileMenuOpen(false);
                                        setActiveDropdown(null);
                                      }}
                                    >
                                      {dropdownItem.name}
                                      <motion.span 
                                        className="ml-auto h-0.5 w-3 bg-amber-400"
                                        initial={{ scaleX: 0 }}
                                        whileHover={{ scaleX: 1, originX: 0 }}
                                      />
                                    </Link>
                                  )}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
                
                <div className="pt-4 border-t mt-4">
                  <a
                    href="tel:+919391911699"
                    className="flex items-center gap-3 w-full px-4 py-3 bg-blue-50 text-blue-900 rounded-lg mb-4"
                  >
                    <div className="bg-blue-100 p-2 rounded-full">
                      <FiPhone className="text-blue-600" />
                    </div>
                    <span className="font-medium">646 732 4328</span>
                  </a>
                  
                  <button 
                    className="btn-shine w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-blue-900 px-4 py-3.5 rounded-lg font-medium hover:shadow-md transition"
                    onClick={handleNavigate}
                  >
                    Contact Us 
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;