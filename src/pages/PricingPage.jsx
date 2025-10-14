import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiX,
  FiArrowRight,
  FiDollarSign,
  FiUsers,
  FiPieChart,
  FiBarChart2,
  FiStar,
  FiChevronRight,
  FiZap,
  FiTrendingUp,
  FiUser,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiEdit2,
  FiPlus,
  FiMinus,
} from "react-icons/fi";
import ROICalculator from "./ROICalculator";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";

const PricingPage = () => {
  const [selectedPlan, setSelectedPlan] = useState("");
  const [showROI, setShowROI] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  
  // State for API data
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch plans from API
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const response = await fetch('https://fpnainsightsapi.mavenerp.in/api/v1/company/user/auth/package-plans/');
        if (!response.ok) {
          throw new Error('Failed to fetch plans');
        }
        const data = await response.json();
        setPlans(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  // Format API data to match our component structure
  const formatApiPlans = (apiPlans) => {
    return apiPlans.map(plan => {
      // Determine which package type based on name
      let packageType = {};
      
      if (plan.name.toLowerCase().includes('starter')) {
        packageType = {
          plan: "Starter",
          popular: false,
          color: "from-sky-900 to-sky-700",
          borderColor: "border-blue-400",
        };
      } else if (plan.name.toLowerCase().includes('professional')) {
        packageType = {
          plan: "Professional",
          popular: true,
          color: "from-blue-600 to-indigo-700",
          borderColor: "border-purple-400",
        };
      } else if (plan.name.toLowerCase().includes('enterprise')) {
        packageType = {
          plan: "Enterprise",
          popular: false,
          color: "from-sky-900 to-sky-700",
          borderColor: "border-amber-400",
        };
      } else {
        // Default for any other plans
        packageType = {
          plan: plan.name,
          popular: false,
          color: "from-gray-600 to-gray-800",
          borderColor: "border-gray-400",
        };
      }
      
      return {
        ...plan,
        ...packageType,
        users: `${plan.collaborators} Collaborators, ${plan.business_users} Business Users, ${plan.view_only} View-Only`,
        defaultUsers: {
          collaborators: plan.collaborators,
          business: plan.business_users,
          viewOnly: plan.view_only,
        },
      };
    });
  };
  const userRoles = [
    {
      feature: "Financial Reporting & Dashboards",
      collaborator: "Full access (create, edit, share)",
      business: "Limited access (department-specific)",
      viewOnly: "View-only",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: true,
    },
    {
  feature: "Drill-Down to Transactions (limited to specific department)",
      collaborator: "Yes",
      business: "Yes",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Budget Preparation",
      collaborator: "Create & edit full budgets",
      business: "Contribute inputs (dept/product level)",
      viewOnly: "Not available",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Rolling Forecasts",
      collaborator: "Full access",
      business: "Contribute at department/product level",
      viewOnly: "Not available",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Scenario Planning (What-If Analysis)",
      collaborator: "Yes",
      business: "No",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: false,
      viewOnlyAccess: false,
    },
    {
  feature: "Department-Level Forecasting (limited to specific department)",
      collaborator: "Yes",
      business: "Yes",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Client / Product-Level Forecasting",
      collaborator: "Yes",
      business: "Yes",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Workflow & Collaboration",
      collaborator: "Full participation (assign/review/approve)",
      business: "Limited (contribute/respond)",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: false,
    },
    {
      feature: "Approval Rights",
      collaborator: "Yes",
      business: "No",
      viewOnly: "No",
      collaboratorAccess: true,
      businessAccess: false,
      viewOnlyAccess: false,
    },
    {
  feature: "Conversational AI (Ask Finance)",
  collaborator: "Included",
  business: "Included",
  viewOnly: "Included",
  collaboratorAccess: true,
  businessAccess: true,
  viewOnlyAccess: true,
},
{
  feature: "AI-Powered Insights & Recommendations",
  collaborator: "Included",
  business: "Included",
  viewOnly: "Included",
  collaboratorAccess: true,
  businessAccess: true,
  viewOnlyAccess: true,
},
    {
      feature: "Export to Excel / PDF",
      collaborator: "Yes",
      business: "Yes",
      viewOnly: "Yes",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: true,
    },
    {
      feature: "Security & Permissions",
      collaborator: "Role-based + advanced",
      business: "Role-based + advanced",
      viewOnly: "Role-based + advanced",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: true,
    },
    {
      feature: "Support",
      collaborator: "Priority support",
      business: "Priority support",
      viewOnly: "Priority support",
      collaboratorAccess: true,
      businessAccess: true,
      viewOnlyAccess: true,
    },
  ];

  const addOns = [
    {
      module: "Sales Performance Analytics",
      price: 5000,
      icon: <FiBarChart2 />,
      color: "from-blue-400 to-cyan-400",
    },
    {
      module: "HR Analytics",
      price: 5000,
      icon: <FiUsers />,
      color: "from-purple-400 to-green-400",
    },
    {
  module: "Department-Level Analytics",
  price: 7500,
  icon: <FiPieChart />,
  color: "from-amber-400 to-orange-400",
  description: "(Finance, IT, Marketing etc.,)",
},
    {
      module: "Full Analytics Suite",
      price: 15000,
      icon: <FiStar />,
      color: "from-green-400 to-teal-400",
    },
  ];

  const additionalLicenses = [
    { type: "Collaborator", price: 3290 },
    { type: "Business", price: 2850 },
    { type: "View-Only", price: 2250 },
  ];

  // const formatCurrency = (amount) => {
  //   return new Intl.NumberFormat("en-US", {
  //     style: "currency",
  //     currency: "USD",
  //     minimumFractionDigits: 0,
  //   }).format(amount);
  // };

  const PulseBorder = ({ color }) => (
    <motion.div
      className="absolute inset-0 rounded-2xl"
      style={{
        border: `2px solid ${color}`,
        opacity: 0.7,
        filter: "blur(8px)",
      }}
      animate={{
        scale: [1, 1.05, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // const PulseBorder = ({ color }) => (
  //   // ... (same as before)
  // );

  const handlePlanSelect = (pkg) => {
    setSelectedPlan(pkg.name);
    setSelectedPackage(pkg);
    setShowPackageModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("https://fpnainsightsapi.mavenerp.in/api/v1/blogs/send-inquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: formData.email,
        phone: formData.phone || null,
        company: formData.company || null,
        additional_message: formData.message || null,
        subscription_plan_id: selectedPackage.subscription_plan_id, // dynamic plan ID from API
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send inquiry");
    }

    Swal.fire({
      title: "Thank You!",
      text: "Your inquiry has been sent. Our team will contact you within 24 hours.",
      icon: "success",
      confirmButtonText: "OK",
      confirmButtonColor: "#0ea5e9",
    }).then(() => {
      // Reset form and modal
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
      setShowPackageModal(false);
      setSelectedPlan("");
    });
  } catch (error) {
    Swal.fire({
      title: "Error!",
      text: error.message || "Something went wrong. Please try again later.",
      icon: "error",
      confirmButtonText: "OK",
      confirmButtonColor: "#ef4444",
    });
  }
};


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sky-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  const formattedPlans = formatApiPlans(plans);

  return (
    <>
      <Helmet>
        <title>LedgerAI Pricing | Plans for Smarter Business Planning</title>
        <meta
          name="description"
          content="Choose the right LedgerAI plan. Transparent pricing for businesses of all sizes to access AI-powered forecasting, reporting, and planning."
        />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-18 px-5">
  <BackgroundAnimation />
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="max-w-7xl mx-auto"
  >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-3xl md:text-5xl font-bold text-sky-900 mb-3"
            >
              LedgerAI Pricing
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-lg text-sky-700 max-w-3xl mx-auto"
            >
              Choose the perfect plan for your financial planning and analysis needs
            </motion.p>
          </div>

          {/* Packages Section */}
          <section className="mb-16 px-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {formattedPlans.map((pkg, index) => (
                <motion.div
                  key={pkg.subscription_plan_id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className={` overflow-hidde rounded-3xl shadow-lg   transition-all duration-300 cursor-pointer`}
                  onClick={() => handlePlanSelect(pkg)}
                >
                  <div className="relative z-10 rounded-3xl">
                    {/* Most Popular Badge */}
                    {pkg.popular && (
                      <div className=" absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange-400 to-yellow-500 text-white px-6 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-md z-100">
                        <span className="animate-pulse font-bold">⭐ Most Popular</span>
                      </div>
                    )}


                    {/* Header */}
                    <div
                      className={`bg-gradient-to-r ${pkg.color} text-white py-6 rounded-t-2xl px-6 relative overflow-hidden`}
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 bg-white opacity-10 rounded-full"></div>
                      <div className="absolute bottom-0 left-0 w-24 h-24 -ml-12 -mb-12 bg-white opacity-10 rounded-full"></div>

                      <h3 className="text-2xl font-bold relative z-10 tracking-wide">
                        {pkg.name}
                      </h3>
                      <div className="flex items-end mt-3 relative z-10">
                        <span className="text-4xl font-bold drop-shadow-sm">
                          {formatCurrency(pkg.price)}
                        </span>
                        <span className="ml-2 text-sky-100 text-sm">/{pkg.billing_cycle}</span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="bg-white p-6">
                      <div className="flex items-center text-gray-600 mb-4 text-sm">
                        <FiUsers className="mr-2 text-sky-600 flex-shrink-0" />
                        <span>{pkg.users}</span>
                      </div>
                      
                      {/* Modules included */}
                      {/* <div className="mb-4">
                        <p className="text-sm font-medium text-gray-700 mb-2">Includes :</p>
                        <div className="flex flex-wrap gap-1">
                          {pkg.modules.map(module => (
                            <span key={module.module_id} className="text-xs bg-sky-100 text-sky-800 px-2 py-1 rounded">
                              {module.name}
                            </span>
                          ))}
                        </div>
                      </div> */}

                      {/* Button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center ${
                          selectedPlan === pkg.name
                            ? "bg-sky-900 text-white shadow-lg"
                            : "bg-sky-200 text-sky-900 hover:bg-sky-300"
                        } transition-all duration-300 relative overflow-hidden`}
                      >
                        <span className="relative z-10 flex items-center text-sm md:text-base">
                          {selectedPlan === pkg.name ? "Selected" : "Select Plan"}
                          <FiArrowRight className="ml-2" />
                        </span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Package Selection Modal */}
          <AnimatePresence>
            {showPackageModal && selectedPackage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50"
                onClick={() => setShowPackageModal(false)}
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="bg-gradient-to-r from-sky-700 to-sky-900 text-white p-5 rounded-t-xl">
                    <h2 className="text-2xl font-bold">Selected Plan: {selectedPackage.name}</h2>
                    <p className="mt-2">
                      Price: {formatCurrency(selectedPackage.price)}/{selectedPackage.billing_cycle}
                    </p>
                  </div>

                  <div className="p-5">
                    {/* Plan Details */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-sky-900 mb-3 flex items-center">
                        <FiUsers className="mr-2" /> Plan Details
                      </h3>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-sky-50 p-3 rounded-lg">
                          <h4 className="font-medium text-sky-800">User Limits</h4>
                          <p className="text-sm">Total Users: {selectedPackage.user_limit}</p>
                          <p className="text-sm">Business Users: {selectedPackage.business_users}</p>
                          <p className="text-sm">Collaborators: {selectedPackage.collaborators}</p>
                          <p className="text-sm">View-Only: {selectedPackage.view_only}</p>
                        </div>
                        
                        <div className="bg-sky-50 p-3 rounded-lg">
                          <h4 className="font-medium text-sky-800">Billing</h4>
                          <p className="text-sm">Cycle: {selectedPackage.billing_cycle}</p>
                          <p className="text-sm">Price: {formatCurrency(selectedPackage.price)}</p>
                        </div>
                      </div>
                      
                      {/* <div className="bg-sky-50 p-3 rounded-lg">
                        <h4 className="font-medium text-sky-800 mb-2">Included Modules</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedPackage.modules.map(module => (
                            <span key={module.module_id} className="text-xs bg-sky-200 text-sky-800 px-3 py-1 rounded-full">
                              {module.name}
                            </span>
                          ))}
                        </div>
                      </div> */}
                    </div>

                    <form onSubmit={handleSubmit}>
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-sky-900 mb-3 flex items-center">
                          <FiUser className="mr-2" /> Contact Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Full Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Email *
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Phone
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Company
                            </label>
                            <input
                              type="text"
                              name="company"
                              value={formData.company}
                              onChange={handleInputChange}
                              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                          <FiMessageSquare className="mr-2" /> Additional Message
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                          placeholder="Tell us about your specific needs or questions..."
                        ></textarea>
                      </div>

                      <div className="flex justify-end space-x-3">
                        <button
                          type="button"
                          onClick={() => setShowPackageModal(false)}
                          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 transition-colors flex items-center"
                        >
                          Send Inquiry <FiArrowRight className="ml-2" />
                        </button>
                      </div>
                    </form>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <section className="mb-16">
            <h2 className="text-2xl font-bold text-sky-900 mb-6 text-center">
              User Role Comparison
            </h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-sky-100">
              <div className="grid grid-cols-4 gap-3 p-3 bg-sky-900 text-white font-semibold text-sm">
                <div className="p-2">Feature / Access</div>
                <div className="p-2 text-center">Collaborator User</div>
                <div className="p-2 text-center">Business User</div>
                <div className="p-2 text-center">View-Only User</div>
              </div>

              <div className="divide-y divide-gray-100">
                {userRoles.map((role, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.03 }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-4 gap-3 p-3 hover:bg-sky-50 transition-colors duration-150 text-sm"
                    onMouseEnter={() => setHoveredItem(index)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <div className="p-2 font-medium text-sky-900">
                      {role.feature}
                    </div>

                    <div className="p-2 text-center">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                          role.collaboratorAccess
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {role.collaboratorAccess ? (
                          <FiCheck size={14} />
                        ) : (
                          <FiX size={14} />
                        )}
                      </motion.div>
                      <p className="mt-1 text-xs text-gray-600">
                        {role.collaborator}
                      </p>
                    </div>

                    <div className="p-2 text-center">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                          role.businessAccess
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {role.businessAccess ? (
                          <FiCheck size={14} />
                        ) : (
                          <FiX size={14} />
                        )}
                      </motion.div>
                      <p className="mt-1 text-xs text-gray-600">
                        {role.business}
                      </p>
                    </div>

                    <div className="p-2 text-center">
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                          role.viewOnlyAccess
                            ? "bg-green-100 text-green-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {role.viewOnlyAccess ? (
                          <FiCheck size={14} />
                        ) : (
                          <FiX size={14} />
                        )}
                      </motion.div>
                      <p className="mt-1 text-xs text-gray-600">
                        {role.viewOnly}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Add-Ons Section */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-sky-900 mb-6 text-center">
              Add-Ons (Annual)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {addOns.map((addOn, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white rounded-xl p-4 shadow-md border border-sky-100 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 -mr-5 -mt-5 bg-sky-100 opacity-30 rounded-full"></div>
                  <div
                    className={`text-2xl text-sky-600 mb-3 p-2 bg-gradient-to-r ${addOn.color} rounded-lg w-10 h-10 flex items-center justify-center text-white`}
                  >
                    {addOn.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-sky-900 mb-1">
  {addOn.module}
</h3>
{addOn.description && (
  <p className="text-xs text-gray-600 mb-2">{addOn.description}</p>
)}
<div className="text-xl font-bold text-sky-700">
  {formatCurrency(addOn.price)}
</div>
                  {/* <motion.button 
                  whileHover={{ x: 3 }}
                  className="mt-3 w-full py-1.5 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition-colors duration-300 text-sm flex items-center justify-center"
                >
                  Add to Plan <FiChevronRight className="ml-1" />
                </motion.button> */}
                </motion.div>
              ))}
            </div>
          </section>

          {/* Implementation & Extra Licenses Section */}
          {/* <section className="mb-16">
          <h2 className="text-2xl font-bold text-sky-900 mb-6 text-center">
            Implementation & Extra Licenses
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-gradient-to-r from-sky-600 to-cyan-600 text-white p-5 rounded-xl shadow-lg mb-6"
          >
            <h3 className="text-lg font-semibold mb-3">
              Implementation Services
            </h3>
            <ul className="space-y-1 text-sm">
              <li className="flex items-start">
                <FiCheck className="mt-0.5 mr-2 text-green-300 flex-shrink-0" />
                <span>
                  Standard Implementation & Setup: starts at $12,500 (includes
                  configuration, 1 integration, customization)
                </span>
              </li>
              <li className="flex items-start">
                <FiCheck className="mt-0.5 mr-2 text-green-300 flex-shrink-0" />
                <span>
                  Complex Implementations: quote-based (multi-entity,
                  multi-currency, complex integrations)
                </span>
              </li>
            </ul>
          </motion.div>

          <h3 className="text-xl font-semibold text-sky-900 mb-4 text-center">
            Additional Licenses (Annual)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {additionalLicenses.map((license, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-gradient-to-l from-sky-100 to-blue-300 p-4 rounded-xl shadow-sm border border-sky-100 hover:shadow-md transition-all duration-300"
              >
                <h4 className="text-lg font-semibold text-sky-900 mb-2">
                  {license.type}
                </h4>
                <div className="text-xl font-bold text-sky-700">
                  {formatCurrency(license.price)}
                </div>
                <button className="mt-3 w-full py-1.5 bg-sky-100 text-sky-700 rounded-lg hover:bg-sky-200 transition-colors duration-300 text-sm">
                  Add License
                </button>
              </motion.div>
            ))}
          </div>
        </section> */}

          {/* ROI Calculator Toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "-50px" }}
            className="text-center mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowROI(!showROI)}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center mx-auto"
            >
              <FiDollarSign className="mr-2" />
              {showROI ? "Hide ROI Calculator" : "Show ROI Calculator"}
            </motion.button>
          </motion.div>

          {/* ROI Calculator Section */}
          <AnimatePresence>
            {showROI && (
              <motion.section
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-gradient-to-br from-cyan-50 to-sky-100 md:p-6 p-0 rounded-xl shadow-inner "
              >
                <ROICalculator />
              </motion.section>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
};



// Add this component inside your PricingPage component, before the return statement
const BackgroundAnimation = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    {/* Animated circles */}
    <motion.div
      className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full opacity-20 blur-xl"
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
    
    <motion.div
      className="absolute top-3/4 right-1/4 w-48 h-48 bg-cyan-300 rounded-full opacity-15 blur-xl"
      animate={{
        x: [0, -80, 0],
        y: [0, 60, 0],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
    />
    
    <motion.div
      className="absolute bottom-1/3 left-3/4 w-32 h-32 bg-sky-400 rounded-full opacity-10 blur-xl"
      animate={{
        x: [0, 60, 0],
        y: [0, -80, 0],
        scale: [1, 1.4, 1],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2,
      }}
    />
    
    <motion.div
      className="absolute top-1/2 right-1/2 w-40 h-40 bg-teal-300 rounded-full opacity-15 blur-xl"
      animate={{
        x: [0, -100, 0],
        y: [0, 40, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 3,
      }}
    />

    {/* Floating particles */}
    {[...Array(8)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 bg-sky-400 rounded-full opacity-30"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -30, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.5,
        }}
      />
    ))}
  </div>
);

export default PricingPage;
