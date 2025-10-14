import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './Home';
import FinancePage from './pages/FinancePage';
import HRPage from './pages/HRPage';
import SalesPage from './pages/SalesPage';
import BusinessExecutivesDashboard from './pages/BusinessExecutivesDashboard';
import AllService from './pages/AllService';
import AboutPage from './pages/About';
import ContactPage from './pages/ContactPage';
import BlogPage from './pages/BlogPAge';
import Footer from './components/Footer';
import ScrollToTop from './ScrollToTop';
import PrivacyPolicy from './pages/PrivacyPolicy';
import PricingPage from './pages/PricingPage';
import ChatWidget from './components/ChatWidget';
import { HelmetProvider } from 'react-helmet-async';
import CookieConsent from './pages/CookieConsent';
import TermsAndConditions from './pages/TermsAndConditions';
import SingleBlog from './pages/SingleBlog';
import Cursor from './Cursor';
import VossvioLanding from './pages/VossvioLanding';


const App = () => {
  const handleGetQuote = () => {
    // Handle quote request
    console.log("Get Quote clicked");
  };

  return (
    <HelmetProvider>
      {/* <VossvioLanding /> */}
    <Router>
      <div className="min-h-screen md:mt-15 mt-0  bg-sky-50">
        <Cursor />
        <CookieConsent />
        <ScrollToTop />
        {/* <ChatWidget /> */}
        <Navbar onQuote={handleGetQuote} />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/about" element={<AboutPage />} />
          <Route path="/Contact" element={<ContactPage />} />
          <Route path="/finance" element={<FinancePage />} />
          <Route path="/hr" element={<HRPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/all-service" element={<AllService />} />
          <Route path="/blogs" element={<BlogPage />} />
          <Route path="/business-executives" element={<BusinessExecutivesDashboard />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/pricings" element={<PricingPage />} />
          <Route path="/terms&conditions" element={<TermsAndConditions />} /> */}
<Route path="/blog/:id" element={<SingleBlog />} />
          
        </Routes>
        <Footer />
      </div>
    </Router>
    </HelmetProvider>
  );
}

export default App;