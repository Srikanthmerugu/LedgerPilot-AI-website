import React, { useState } from "react";
import Swal from "sweetalert2";

import {
  FiPhone,
  FiMail,
  FiArrowRight,
  FiTrendingUp,
  FiBarChart2,
  FiDollarSign,
  FiShield,
  FiUsers,
  FiDatabase,
  FiHelpCircle,
  FiCalendar,
  FiClock,
  FiHeadphones,
  FiStar,
} from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import contact from "../assets/Dashboard-images/contact-img.png";
import { FiChevronDown } from "react-icons/fi"; // add this import at top


const ContactPage = () => {
  const navigate = useNavigate();
  const handleNavigation = () => navigate("/all-service");

const [dropdownOpen, setDropdownOpen] = useState(false);
const interests = ["Finance", "Sales", "HR"];
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
    interest: "Select here",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

     if (
    !formData.name ||
    !formData.company ||
    !formData.email ||
    !formData.message ||
    formData.interest === "Select here"
  ) {
    Swal.fire({
      title: "⚠️ Missing Information",
      text: "Please fill out all required fields, including selecting your interest.",
      icon: "warning",
      confirmButtonText: "OK",
      confirmButtonColor: "#f59e0b",
    });
    return;
  }


    try {
      const response = await fetch(
        "https://fpnainsightsapi.mavenerp.in/api/v1/blogs/book-demo",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            company: formData.company,
            email: formData.email,
            interests: formData.interest,
            message: formData.message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit request");
      }

      await response.json();

      Swal.fire({
        title: "✅ Request Sent!",
        text: "Thank you! Your demo request has been submitted. Our team will contact you soon.",
        icon: "success",
        confirmButtonText: "OK",
        confirmButtonColor: "#0ea5e9",
      });

      // Reset form after success
      setFormData({
        name: "",
        company: "",
        email: "",
        message: "",
        interest: "Select here",
      });
    } catch (error) {
      console.error("Error submitting form:", error);

      Swal.fire({
        title: "❌ Error!",
        text: error.message || "Something went wrong. Please try again later.",
        icon: "error",
        confirmButtonText: "OK",
        confirmButtonColor: "#ef4444",
      });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-200 via-blue-200 to-indigo-500">
      {/* Floating Background Shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-sky-900 rounded-full opacity-30 mix-blend-multiply filter blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-900 rounded-full opacity-30 mix-blend-multiply filter blur-3xl animate-float-medium"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-900 rounded-full opacity-20 mix-blend-multiply filter blur-3xl animate-float-fast"></div>
      </div>

      {/* Header Section */}
      <section className="relative py-22 pb-5 md:py-14">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-sky-900 mb-4">
              Let's Transform Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">
                Financial Future
              </span>
            </motion.h1>
            <motion.p className="text-lg text-sky-700 mb-6">
              Connect with our experts to discover how our AI-powered solutions
              can revolutionize your financial operations.
            </motion.p>

            <div className="flex flex-wrap justify-center gap-3">
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm text-sm">
                <FiClock className="text-sky-600 mr-2" />
                <span className="text-sky-800">24h Avg Response</span>
              </div>
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm text-sm">
                <FiHeadphones className="text-sky-600 mr-2" />
                <span className="text-sky-800">Expert Support</span>
              </div>
              <div className="flex items-center bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm text-sm">
                <FiStar className="text-sky-600 mr-2" />
                <span className="text-sky-800">97% Satisfaction</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="relative py-8  backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Contact Info */}
            <motion.div className="p-5 rounded-2xl bg-gradient-to-br from-sky-50/80 to-indigo-50/80 backdrop-blur-sm border border-white/50 shadow-md">
              <h2 className="mb- text-2xl text-center font-bold text-sky-800">
                Contact Information
              </h2>
              <p className="mb-5 text-center text-sky-700 text-sm">
                Reach out to start your transformation today.
              </p>

              <div className="flex items-center md:space-x-4 space-x-0 justify-center">
                <img 
                // src="https://img.freepik.com/premium-vector/customer-service-modern-flat-concept-web-banner-design-woman-consultant-working-laptop_9209-8166.jpg"
                src={contact}
                 alt="Contact Us" className="w-80 rounded-lg object-cover mr-5 hidden md:block" />
                {" "}
                <div className="space-y-4">
                  <div className="flex items-center p-3 bg-white rounded-xl shadow-sm">
                    <div className="p-2 rounded-full bg-sky-100 mr-3">
                      <FiPhone className="w-5 h-5 text-sky-600" />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">
                        Call Us
                      </h5>
                      <a
                        href="tel:6467324328"
                        className="text-gray-700 text-sm hover:text-sky-600"
                      >
                        646 732 4328
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center p-3 bg-white rounded-xl shadow-sm">
                    <div className="p-2 rounded-full bg-red-100 mr-3">
                      <FiMail className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">Email</h5>
                      <a
                        href="mailto:sales@LedgerAI.com"
                        className="text-gray-700 text-sm hover:text-sky-600"
                      >
                        sales@LedgerAI.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center p-3 bg-white rounded-xl shadow-sm">
                    <div className="p-2 rounded-full bg-amber-100 mr-3">
                      <FiCalendar className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">
                        Schedule
                      </h5>
                      <p className="text-gray-700 text-sm">Book a free demo</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div className="p-5 rounded-2xl bg-gradient-to-br from-white to-gray-50/80 backdrop-blur-sm border border-white/50 shadow-md">
              <h2 className="mb- text-center text-2xl font-bold text-sky-800">
                Book Your Demo
              </h2>
              <p className="mb-4 text-center text-gray-600 text-sm">
                Experience AI-driven financial insights tailored to your needs.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name *"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-0"
                  />
                  <input
                    type="text"
                    name="company"
                    placeholder="Company *"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-0"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-0"
                  />
                

<div className="relative">
  <div
    onClick={() => setDropdownOpen(!dropdownOpen)}
    className={`w-full flex justify-between items-center px-3 py-2 border rounded-lg text-sm bg-white cursor-pointer ${
      formData.interest === "Select here"
        ? "border-red-400"
        : "border-gray-200 focus:ring-2 focus:ring-sky-500"
    }`}
  >
    <span
      className={
        formData.interest === "Select here" ? "text-gray-400" : "text-gray-700"
      }
    >
      {formData.interest}
    </span>
    <FiChevronDown
      className={`transition-transform duration-200 ${
        dropdownOpen ? "rotate-180 text-sky-600" : "text-gray-500"
      }`}
    />
  </div>

  {dropdownOpen && (
    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
      {interests.map((item) => (
        <div
          key={item}
          onClick={() => {
            setFormData({ ...formData, interest: item });
            setDropdownOpen(false);
          }}
          className="px-3 py-2 text-sm hover:bg-sky-100 text-gray-700 cursor-pointer"
        >
          {item}
        </div>
      ))}
    </div>
  )}

  {formData.interest === "Select here" && (
    <p className="text-xs text-red-500 mt-1">* Please select an interest</p>
  )}
</div>


                </div>

                <textarea
                  name="message"
                  rows={4}
                  placeholder="Your Message *"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-0"
                ></textarea>

                <motion.button
                  type="submit"
                  className="w-full py-2.5 font-bold text-white text-sm bg-gradient-to-r from-indigo-600 to-sky-600 rounded-lg shadow hover:from-indigo-700 hover:to-sky-700"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Submit Request <FiArrowRight className="inline ml-1" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Insights Section */}
      <section className="py-10 bg-gradient-to-br from-sky-50/50 to-blue-50/50">
        <div className="container mx-auto px-4">
          <motion.div className="text-center">
            <h2 className="mb-3 text-4xl font-bold text-sky-900">
              Transform Your Financial Strategy
            </h2>
            <p className="max-w-xl mx-auto mb-8 text-md text-gray-600">
              AI-powered insights that drive growth, reduce costs, and optimize
              financial performance.
            </p>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                {
                  icon: <FiTrendingUp />,
                  title: "Trend Analysis",
                  color: "sky",
                },
                {
                  icon: <FiBarChart2 />,
                  title: "Visualization",
                  color: "indigo",
                },
                {
                  icon: <FiDollarSign />,
                  title: "Cost Savings",
                  color: "green",
                },
                { icon: <FiShield />, title: "Secure", color: "orange" },
                { icon: <FiUsers />, title: "Collaboration", color: "red" },
                { icon: <FiDatabase />, title: "Integration", color: "cyan" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="p-3 text-center bg-white rounded-xl shadow hover:shadow-md text-sm"
                >
                  <div
                    className={`p-2 mb-2 rounded-full bg-${item.color}-100 text-${item.color}-600 inline-flex`}
                  >
                    {item.icon}
                  </div>
                  <h5 className="font-semibold text-gray-800">{item.title}</h5>
                </motion.div>
              ))}
            </div>

            <motion.button
              onClick={handleNavigation}
              className="mt-6 px-6 py-2 text-sm font-bold text-sky-600 border-2 border-sky-600 rounded-lg hover:bg-sky-600 hover:text-white"
            >
              Explore Features <FiArrowRight className="inline ml-1" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Animation styles */}
      <style jsx>{`
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 12s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 10s ease-in-out infinite;
        }
        @keyframes float-slow {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(15px, -20px);
          }
        }
        @keyframes float-medium {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-20px, 15px);
          }
        }
        @keyframes float-fast {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(8px, -10px);
          }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
