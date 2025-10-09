
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import about from "../assets/Dashboard-images/about1.jpg"
// import BreadCumb from "../Components/Common/BreadCumb";
// import Cta1 from "../Components/Cta/Cta1";

const AboutPage = () => {
  useEffect(() => {
    // Add any initialization code if needed
  }, []);

  return (
    <>
    <Helmet>
        <title>About LedgerAI | Redefining AI-Powered FP&A</title>
        <meta name="description" content=" Discover LedgerAI — founded to simplify planning and empower every business with AI-driven financial, workforce, and sales insights." />
      </Helmet>
      {" "}
      <div className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
          <div className="absolute top-10 left-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-bounce"></div>
          <div className="absolute top-1/3 right-0 w-80 h-80 bg-sky-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-ping"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-spin"></div>
          <div className="absolute bottom-20 right-40 w-64 h-64 bg-sky-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-fast"></div>
        </div>

        {/* <BreadCumb Title="About Us" /> */}

        {/* Header Section */}
        {/* <section className="py-16 md:py-14 relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-200 to-blue-200">
  Animated shapes
  <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-blue-200/30 animate-float"></div>
  <div className="absolute top-1/4 right-20 w-16 h-16 bg-white/20 animate-pulse-slow rounded-lg"></div>
  <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-100/40 animate-float-delayed"></div>
  <div className="absolute bottom-1/3 right-1/4 w-12 h-12 bg-white/30 animate-pulse rounded-full"></div>
  <div className="absolute top-1/3 left-1/4 w-14 h-14 bg-blue-300/20 animate-float"></div>
  <div className="absolute bottom-10 right-10 w-18 h-18 bg-white/25 animate-pulse-slow rounded-lg"></div>
  
  <div className="container mx-auto px-4 md:px-6 relative z-10">
    <div className="flex max-w-4xl mx-auto flex-col items-center text-center">
      <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-sky-900 mb-6 leading-tight">
        Built by Finance Professionals, for Finance and Business Teams
      </h1>
      <p className="text-xl text-sky-700  leading-relaxed max-w-3xl">
        We combine decades of financial expertise with cutting-edge technology to deliver solutions that truly understand your needs.
      </p>
      <button className="bg-sky-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-sky-700 transition-all duration-300 transform hover:-translate-y-1">
        Discover Our Solutions
      </button>
    </div>
  </div>
</section> */}

        {/* Founding Story Section */}
        <section className="py-10 md:py-14 bg-gradient-to-br from-sky-100 to-blue-100 relative">
          <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-blue-500/30 animate-float"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-blue-500/30 animate-pulse-slow rounded-lg"></div>
          <div className="absolute bottom-20 left-20 w-24 h-24 bg-blue-500/30 animate-float-delayed"></div>
          <div className="absolute bottom-1/3 right-1/4 w-12 h-12 bg-blue-500/30 animate-pulse rounded-full"></div>
          <div className="absolute top-1/3 left-1/4 w-14 h-14 bg-blue-500/30 animate-float"></div>
          <div className="absolute bottom-10 right-10 w-18 h-18 bg-blue-500/30 animate-pulse-slow rounded-lg"></div>
          <div className="absolute inset-0 bg-white/30"></div>
          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-16 mt-10 md:mt-0">
              <h2 className="text-3xl md:text-4xl font-bold text-sky-900 mb-4">
                Our Founding Story
              </h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-lg text-sky-700">
                  Founded in 2021 by a seasoned CFO with over two decades of
                  experience, LedgerAI was created to address the critical
                  gaps in financial planning and analysis tools.
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center">
              <div className="w-full lg:w-1/2 order-2 lg:order-1 lg:pr-10">
                <h3 className="text-2xl md:text-3xl font-bold text-sky-900 mb-6">
                  From Frustration to Innovation
                </h3>
                <p className="text-sky-700 mb-4 leading-relaxed">
                  After years of struggling with disconnected financial systems,
                  manual reporting processes, and tools that couldn't provide
                  the strategic insights needed, our founder envisioned a better
                  way. The existing solutions were either too simplistic or
                  overly complex, failing to bridge the gap between data and
                  actionable business strategy.
                </p>
                <p className="text-sky-700 leading-relaxed">
                  LedgerAI was born from this frustration - a platform built
                  by someone who has lived the challenges of corporate finance
                  and understands what finance teams truly need to drive
                  business growth.
                </p>
              </div>
              <div className="w-full lg:w-1/2 mb-10 lg:mb-0 order-1 lg:order-2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-sky-500 rounded-2xl blur-lg opacity-30"></div>
                  <img
                    // src="https://img.freepik.com/premium-vector/5g0bl_458444-2966.jpg"
                    src={about}
                    alt="Founding story"
                    className="relative w-full h-auto rounded-2xl shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission and Vision Section */}
        <section className="py-10 md:py-14 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-sky-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-sky-500 to-blue-600 p-4 rounded-full mr-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-sky-900">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sky-700 mb-6">
                  To empower businesses of all sizes with AI-driven financial
                  insights that transform complex data into actionable
                  strategies, enabling informed decision-making and sustainable
                  growth.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Democratize advanced financial analytics
                    </span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Simplify complex financial processes
                    </span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Bridge the gap between data and strategy
                    </span>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-8 border border-sky-100 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-full mr-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-sky-900">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sky-700 mb-6">
                  To redefine how businesses leverage financial data, making
                  enterprise-level insights accessible to every company,
                  regardless of size or resources{" "}
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Make advanced FP&A accessible to all businesses.
                    </span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Set new standards for financial intelligence tools.
                    </span>
                  </li>
                  <li className="flex items-center">
                    <svg
                      className="w-5 h-5 text-sky-500 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sky-700">
                      Continuously innovate at the intersection of finance and
                      technology.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points Section */}
        <section className="py-10 md:py-14 bg-gradient-to-br from-sky-100 to-blue-100 relative">
          <div className="absolute inset-0 bg-white/30"></div>
          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-sky-900 mb-4">
                The Problems We Solve
              </h2>
              <p className="text-lg text-sky-700">
                Addressing the critical pain points faced by modern finance
                teams
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-red-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                      />
                    </svg>
                  ),
                  title: "Disconnected Data Sources",
                  description:
                    "Financial data trapped in siloed systems that don't communicate with each other, requiring manual consolidation.",
                  bgColor: "bg-red-50",
                },
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                  title: "Manual Reporting Processes",
                  description:
                    "Time-consuming manual processes for generating reports, taking valuable time away from strategic analysis.",
                  bgColor: "bg-blue-50",
                },
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  ),
                  title: "Limited Predictive Capabilities",
                  description:
                    "Traditional tools that focus on historical data without providing forward-looking insights for better decision-making.",
                  bgColor: "bg-green-50",
                },
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-yellow-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  ),
                  title: "High Cost of Enterprise Solutions",
                  description:
                    "Expensive enterprise solutions that are out of reach for mid-sized companies, creating an affordability gap.",
                  bgColor: "bg-yellow-50",
                },
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-indigo-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      />
                    </svg>
                  ),
                  title: "Lack of Integration",
                  description:
                    "Difficulty integrating financial planning with operational data, resulting in incomplete pictures of business performance.",
                  bgColor: "bg-indigo-50",
                },
                {
                  icon: (
                    <svg
                      className="w-10 h-10 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  ),
                  title: "Steep Learning Curves",
                  description:
                    "Complex tools that require extensive training, making it difficult for teams to quickly derive value.",
                  bgColor: "bg-gray-50",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-sky-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div
                    className={`p-4 rounded-full ${item.bgColor} inline-flex items-center justify-center mb-4`}
                  >
                    {item.icon}
                  </div>
                  <h5 className="text-xl font-bold text-sky-900 mb-3">
                    {item.title}
                  </h5>
                  <p className="text-sky-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder Quote Section */}
        <section className="py-16 md:py-14 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-sky-600 to-blue-700 text-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full"></div>

                <div className="relative z-10 text-center">
                  <svg
                    className="w-12 h-12 text-white opacity-25 mx-auto mb-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>

                  <blockquote className="text-xl md:text-2xl text-justify italic mb-8 leading-relaxed">
                    "After twenty years in corporate finance, I saw how teams
                    were spending more time wrestling with data than using it to
                    drive real business decisions. I witnessed finance teams
                    struggling with manual data consolidation and report
                    preparation, when they should have been focused on analyzing
                    insights. I founded LedgerAI to change that — to give
                    finance and business leaders the clarity and confidence they
                    need to make strategic decisions, while minimizing the
                    manual effort required by their teams. Our goal is to
                    empower every organization, regardless of size, to turn
                    complexity into opportunity and make smarter decisions
                    faster."
                  </blockquote>

                  <div className="flex items-center justify-center">
                    {/* <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" 
                    alt="Founder"  */}
                    <FaUserCircle className="w-16 h-16 rounded-full mr-4 object-cover border- border-white/30" />
                    <div>
                      <h5 className="font-bold text-lg">Shashi Konduru</h5>
                      <p className="text-white/80">Founder & CEO, Former CFO</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-10 md:py-14 bg-gradient-to-br from-sky-100 to-blue-100 relative">
          <div className="absolute inset-0 bg-white/30"></div>
          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-sky-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-sky-700">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-sky-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  ),
                  title: "Innovation",
                  description:
                    "We continuously push boundaries to develop cutting-edge solutions that address tomorrow's financial challenges today.",
                  color: "text-sky-600",
                },
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  ),
                  title: "Collaboration",
                  description:
                    "We believe the best solutions come from working closely with our clients to understand their unique needs and challenges.",
                  color: "text-green-600",
                },
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  ),
                  title: "Integrity",
                  description:
                    "We maintain the highest ethical standards in all our interactions, ensuring trust and transparency with our clients.",
                  color: "text-blue-600",
                },
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-yellow-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11.933 12.8a1 1 0 000-1.6L6.6 7.2A1 1 0 005 8v8a1 1 0 001.6.8l5.333-4zM19.933 12.8a1 1 0 000-1.6l-5.333-4A1 1 0 0013 8v8a1 1 0 001.6.8l5.333-4z"
                      />
                    </svg>
                  ),
                  title: "Excellence",
                  description:
                    "We're committed to delivering exceptional quality in every aspect of our products and services.",
                  color: "text-yellow-600",
                },
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  ),
                  title: "Customer Success",
                  description:
                    "Our success is measured by our clients' achievements. We're dedicated to helping them reach their financial goals.",
                  color: "text-red-600",
                },
                {
                  icon: (
                    <svg
                      className="w-8 h-8 text-purple-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  ),
                  title: "Continuous Learning",
                  description:
                    "We embrace change and constantly evolve our knowledge and skills to stay at the forefront of financial technology.",
                  color: "text-purple-600",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg p-6 border border-sky-100 hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 rounded-full bg-sky-50 mr-4">
                      {item.icon}
                    </div>
                    <h5 className={`text-xl font-bold ${item.color}`}>
                      {item.title}
                    </h5>
                  </div>
                  <p className="text-sky-700">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* <Cta1 /> */}

        {/* <style jsx>{`
        @keyframes float-slow {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(20px, -30px) scale(1.05);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        @keyframes float-medium {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(-30px, 20px) scale(1.03);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        @keyframes float-fast {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(10px, -15px) scale(1.02);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-medium 12s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 10s ease-in-out infinite;
        }
      `}</style> */}
      </div>
    </>
  );
};

export default AboutPage;
