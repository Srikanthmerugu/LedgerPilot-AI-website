import React from 'react'
import { motion } from "framer-motion";


const CTASection = () => {
  return (
    <div>

          <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center w-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-10 shadow-lg mb-5"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Transform Your Financial Planning?
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of finance professionals who use LedgerAI to make smarter decisions faster.
          </p>
          <button
          
          onClick={() => window.location.href = '/contact'}
          className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            Get Started Today
          </button>
        </motion.div>





    </div>
  )
}

export default CTASection