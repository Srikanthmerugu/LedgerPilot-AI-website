import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';

const AllService = () => {
  const navigate = useNavigate();
  
  const services = [
    { 
      label: "Finance", 
      href: "/finance", 
      description: "Comprehensive financial management and accounting solutions for businesses of all sizes",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      features: ["Budget Planning", "Investment Analysis", "Tax Optimization", "Financial Reports"]
    },
    { 
      label: "HR", 
      href: "/hr", 
      description: "Human resources management and employee engagement tools for modern workplaces",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      features: ["Talent Acquisition", "Employee Development", "Performance Management", "HR Analytics"]
    },
    { 
      label: "Sales", 
      href: "/sales", 
      description: "Sales pipeline management and customer relationship solutions to boost revenue",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      features: ["Lead Generation", "CRM Integration", "Sales Forecasting", "Customer Retention"]
    },
    { 
      label: "Business Executives", 
      href: "/business-executives", 
      description: "Executive dashboard and business intelligence tools for strategic decision making",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 极速加速器 00-2.83 2M15 11h3m-3 4h2" />
        </svg>
      ),
      features: ["Executive Dashboards", "KPI Tracking", "Strategic Planning", "Market Analysis"]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const handleServiceClick = (href) => {
    navigate(href);
  };

  return (
    <>

      <Helmet>
        <title> LedgerAI Services | Financial, Workforce & Sales Planning</title>
        <meta name="description" content="Explore LedgerAI services in financial, workforce, and sales planning. AI-driven insights that connect strategy, people, and performance." />
      </Helmet>

     <div className="min-h-screen bg-gradient-to-br  from-sky-50 via-blue-50 to-sky-100 py-16 px-4 sm:px-6 lg:px-8 overflow-hidden md:mt-0 mt-5">
      {/* Animated background elements */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <motion.div 
          className="absolute top-10 left-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-0 w-80 h-80 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
            scale: [1, 1.03, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            y: [0, -20, 0],
            x: [0, 15, 0],
            scale: [1, 1.04, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-40 w-64 h-64 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          animate={{
            y: [0, 25, 0],
            x: [0, -20, 0],
            scale: [1, 1.02, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
      </div>

      {/* Animated vector graphics */}
      <motion.svg 
        className="absolute top-20 left-24 hidden lg:block"
        width="150" 
        height="150" 
        viewBox="0 0 200 200"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 0.3, 
          scale: 1,
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 1.5, 
          delay: 0.5,
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <path
          fill="#0ea5e9"
          d="M45.6,-64.2C59.8,-56.5,72.4,-44.5,78.3,-29.1C84.1,-13.6,83.2,5.4,77.1,22.3C71,39.2,59.8,54.1,45.3,63.5C30.8,72.8,12.9,76.7,-2.8,80.7C-18.5,84.7,-34.9,88.9,-46.5,80.8C-58.1,72.7,-64.7,52.4,-70.5,32.4C-76.3,12.4,-81.2,-7.3,-77.3,-24.4C-73.4,-41.5,-60.7,-55.9,-45.8,-63.3C-30.9,-70.6,-15.5,-70.8,0.3,-71.2C16,-71.6,31.4,-72.1,45.6,-64.2Z"
          transform="translate(100 100)"
        />
      </motion.svg>

      <motion.svg 
        className="absolute bottom-40 right-24 hidden lg:block"
        width="120" 
        height="120" 
        viewBox="0 0 200 200"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: 0.3, 
          scale: 1,
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 1.5, 
          delay: 0.8,
          rotate: {
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <path
          fill="#0284c7"
          d="M38.8,-58.9C51.8,-51.5,64.6,-42.3,71.8,-29.2C79,-16.1,80.6,0.9,76.1,15.4C71.6,29.9,61,41.9,48.3,50.8C35.6,59.7,20.8,65.5,5.3,68.9C-10.2,72.3,-20.4,73.4,-30.2,68.7C-40,64,-49.4,53.6,-57.9,41.2C-66.4,28.8,-74,14.4,-74.8,-0.4C-75.6,-15.2,-69.6,-30.4,-60.1,-42.1C-50.6,-53.8,-37.6,-62.1,-23.8,-69.1C-10,-76.1,4.6,-81.9,18.5,-79.9C32.4,-77.9,45.7,-68.2,38.8,-58.9Z"
          transform="translate(100 100)"
        />
      </motion.svg>

      <motion.div 
        className="relative max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="text-center mb-20">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="inline-block mb-6"
          >
            <div className="bg-gradient-to-r from-sky-500 to-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg">
              Our Premium Services
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl font-extrabold text-sky-900 sm:text-5xl sm:tracking-tight lg:text-6xl"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Transform Your Business
          </motion.h1>
          <motion.p 
            className="mt-6 max-w-2xl mx-auto text-xl text-sky-700"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Discover our comprehensive suite of business solutions designed to drive growth and efficiency
          </motion.p>
        </div>

        <motion.div 
          className="grid gap-10 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03,
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer group border border-sky-100 transition-all duration-300"
              onClick={() => handleServiceClick(service.href)}
            >
              {/* Animated gradient bar */}
              <motion.div 
                className="h-2 bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400 bg-[length:200%_100%]"
                initial={{ backgroundPosition: '0% 0%' }}
                whileHover={{ backgroundPosition: '100% 0%' }}
                transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
              />
              
              <div className="md:px-8 px-2 py-5">
                <div className="flex md:flex-row flex-co items-start">
                  <motion.div 
                    className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 text-sky-600 group-hover:from-sky-200 group-hover:to-blue-200 transition-all duration-300 shadow-sm"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    {service.icon}
                  </motion.div>
                  <div className="ml-6">
                    <h3 className="text-2xl font-bold text-sky-900 group-hover:text-sky-700 transition-colors duration-300">{service.label}</h3>
                    <p className="mt- text-sky-700">{service.description}</p>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h4 className="text-sm font-semibold text-sky-600 uppercase tracking-wide">Key Features</h4>
                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature, i) => (
                      <motion.li 
                        key={i}
                        className="flex items-center text-sky-800 group-hover:text-sky-900 transition-colors duration-300"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <svg className="h-5 w-5 text-sky-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                
                <motion.div 
                  className="mt-8 flex items-center text-sky-600 group-hover:text-sky-800 transition-colors duration-300 font-medium"
                  whileHover={{ x: 5 }}
                >
                  <span>Explore service</span>
                  <svg className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              </div>
              
              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* CTA Section */}
        <motion.div 
          className="mt-24 text-center bg-gradient-to-r from-sky-100 to-blue-100 rounded-2xl p-10 shadow-inner border border-sky-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-sky-900">Need a custom solution?</h2>
          <p className="mt-5 text-sky-700 max-w-2xl mx-auto text-lg">Our team of experts can tailor our services to meet your specific business requirements and challenges.</p>
          <motion.button 

            onClick={() => navigate('/contact')}
            className="mt-8 px-8 py-4 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-sky-600 hover:to-blue-700"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Our Team
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
    </>

   
  );
};

export default AllService;