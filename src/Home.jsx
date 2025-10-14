import React, { useEffect } from "react";
import { FiPhoneCall, FiChevronDown, FiX } from "react-icons/fi";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import LogosStrip from "./components/LogosStrip.jsx";
import Features from "./components/Features.jsx";
import Solutions from "./components/Solutions.jsx";
import Highlights from "./components/Highlights.jsx";
import Pricing from "./components/Pricing.jsx";
import FAQ from "./components/FAQ.jsx";
import Blog from "./components/Blog.jsx";
import Footer from "./components/Footer.jsx";
import Modal from "./components/Modal.jsx";
import Dashboard from "./components/Dashboard.jsx";
import "./App.css";
import ChatWidget from "./components/ChatWidget.jsx";
import PlanningUseCases from "./components/PlanningUseCases.jsx";
import FinancePage from "./pages/FinancePage.jsx";
import HRPage from "./pages/HRPage.jsx";
import SalesPage from "./pages/SalesPage.jsx";
import Features2 from "./components/Features2.jsx";
import ERPDashboard from "./components/ERPDashboard.jsx";
import Features3 from "./components/Features3.jsx";
import WhatSetsApartCarousel from "./components/WhatSetsApartCarousel.jsx";
import CTASection from "./pages/CTASection.jsx";
import LatestBlogs from "./components/Blog.jsx";
import BlogList from "./components/Blog.jsx";
import SplineClonerCubes from "./ui/SplineClonerCubes.jsx";
import Carousel from "./components/Carousel.jsx";
import BlueprintDemo from "./pages/BlueprintDemo.jsx";

export default function Home() {
  const [openModal, setOpenModal] = React.useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("in-view");
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-animate]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink font-sans">
     

      {/* <Navbar onQuote={() => setOpenModal(true)} /> */}
      <main >
        <Hero  />
        <Carousel />
        {/* <Dashboard /> */}
        {/* <LogosStrip /> */}
        {/* <ERPDashboard /> */}
        <WhatSetsApartCarousel />
                      <BlueprintDemo />

                <Features />
                {/* <Features3 /> */}


        {/* <Features3 /> */}
        {/* <Solutions /> */}
        <Highlights />

        {/* <PlanningUseCases /> */}


        {/* <Pricing /> */}


       
        {/* <Blog /> */}
        <BlogList />
         <FAQ />
        <CTASection />
                {/* <SplineClonerCubes /> */}

         {/* <ChatWidget /> */}
      </main>
      {/* <Footer onQuote={() => setOpenModal(true)} /> */}
        
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-brand">Get a Quote</h3>
          <p className="text-muted">
            Share details to receive a personalized proposal.
          </p>
          <form className="grid gap-3">
            <input
              className="rounded-lg border border-sky-200 p-3"
              placeholder="Name"
            />
            <input
              className="rounded-lg border border-sky-200 p-3"
              placeholder="Work Email"
            />
            <input
              className="rounded-lg border border-sky-200 p-3"
              placeholder="Company"
            />
            <button className="rounded-lg bg-brand text-white px-4 py-3 hover:bg-brand-600 transition">
              Submit
            </button>
          </form>
        </div>
      </Modal>
    </div>
  );
}
