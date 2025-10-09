import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiShield, FiAward, FiStar } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const tiers = [
  {
    name: "Starter",
    price: "$26,500",
    period: "per year",
    desc: "2 Collaborators, 3 Business Users, 2 View-Only",

    cta: "More Details",
    color: "blue",
  },
  {
    name: "Professional",
    price: "$41,500",
    period: "per year",
    desc: "4 Collaborators, 6 Business Users, 3 View-Only",

    cta: "More Details",
    highlighted: true,
    color: "blue",
  },
  {
    name: "Enterprise",
    price: "$54,900",
    period: "per year",
    desc: "6 Collaborators, 8 Business Users, 4 View-Only",

    cta: "More Details",
    color: "emerald",
  },
];

const PricingCard = ({ tier, onQuote, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/pricings");
  };

  const colorMap = {
    blue: {
      bg: "from-blue-500 to-cyan-500",
      light: "from-blue-50 to-cyan-50",
      text: "text-blue-700",
      border: "border-blue-200",
      button:
        "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700",
      hover: "hover:shadow-blue-200/50",
    },
    blue: {
      bg: "from-blue-500 to-green-500",
      light: "from-blue-50 to-green-50",
      text: "text-blue-700",
      border: "border-blue-200",
      button:
        "bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700",
      hover: "hover:shadow-blue-200/50",
    },
    emerald: {
      bg: "from-emerald-500 to-teal-500",
      light: "from-emerald-50 to-teal-50",
      text: "text-emerald-700",
      border: "border-emerald-200",
      button:
        "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700",
      hover: "hover:shadow-emerald-200/50",
    },
  };

  const colors = colorMap[tier.color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative rounded-2xl p-8 h-full flex flex-col transition-all duration-300 ${
        tier.highlighted
          ? `bg-gradient-to-br ${colors.light} border-2 ${colors.border} shadow-xl`
          : "bg-white border border-gray-200 shadow-lg"
      } ${isHovered ? "shadow-xl " + colors.hover : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      {/* Premium Tag for Highlighted Card */}
      {tier.highlighted && (
        <div className="absolute w-60 mx-auto  -top-4  left-1/2 transform -translate-x-1/2">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            className="text-center bg-gradient-to-r from-blue-600   to-red-600 text-white px-6 py-2 rounded-full flex items-center justify-center gap-2 shadow-lg "
          >
            <FiAward className="text-lg text-center animate-bounce" />
            <span className="font-semibold text-sm text-center animate-bounce">
              MOST POPULAR
            </span>
          </motion.div>
        </div>
      )}

      <div className="text-center mb-6">
        <h3 className={`text-2xl font-bold ${colors.text}`}>{tier.name}</h3>
      </div>

      <div className="text-center mb-6">
        <div className="flex items-baseline justify-center">
          <span className="text-4xl font-bold text-sky-900">{tier.price}</span>
          <span className="text-gray-600 ml-2">{tier.period}</span>
        </div>
        <p className="text-gray-600 mt-2 text-sm">{tier.desc}</p>
      </div>

      <motion.button
        // onClick={onQuote}
        onClick={handleNavigate}
        className={`w-full py-3 px-6 rounded-xl text-white font-semibold transition-all duration-300 ${
          tier.highlighted
            ? "bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 shadow-lg"
            : `${colors.button} shadow-md`
        }`}
        whileHover={{
          scale: 1.03,
          transition: { duration: 0.2 },
        }}
        whileTap={{ scale: 0.98 }}
      >
        {tier.cta}
      </motion.button>

      {/* Hover effect overlay */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.03 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${colors.bg} -z-10`}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function Pricing({ onQuote }) {
  return (
    <section className="mx-auto bg-gradient-to-br from-sky-50 via-white to-cyan-50 max-w-7xl p-5 py-10">
      <motion.div
        className="text-center mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.span
          className="inline-flex items-center text-sm font-semibold text-blue-600 bg-blue-100 px-4 py-2 rounded-full mb-4"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <FiStar className="mr-2" />
          Transparent Pricing
        </motion.span>
        <h2 className="text-4xl md:text-4xl font-bold text-sky-900 ">
          Choose Your Plan
        </h2>
        <p className="text-sky-800 text-lg max-w-3xl mx-auto mt-2">
          Simple, scalable pricing. All plans include implementation services
          (priced separately).
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-7">
        {tiers.map((tier, index) => (
          <PricingCard
            key={tier.name}
            tier={tier}
            onQuote={onQuote}
            index={index}
          />
        ))}
      </div>
      <div className="text-center ">
        {" "}
        <button
onClick={() => handleNavigate("/pricings")}          className="border-0 animate-bounce rounded-4xl text-white px-6 py-2 bg-gradient-to-r from-blue-600 to-sky-900 hover:from-blue-700 hover:to-green-700 shadow-lg"
        >
          For More details, Click Here
        </button>
      </div>

      {/* <motion.div 
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-sm text-gray-500">
          All prices in USD. Annual billing. 30-day money-back guarantee.
        </p>
      </motion.div> */}
    </section>
  );
}
