import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-sky-600 to-blue-700 p-6 text-white">
          <motion.h1 
            className="text-3xl font-bold mb-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Privacy Policy
          </motion.h1>
          <motion.p 
            className="text-sky-100"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Updated On: January 1, 2025
          </motion.p>
        </div>
        
        {/* Content */}
        <motion.div 
          className="p-6 md:p-8 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="space-y-2">
            <p className="text-sky-900">
              At LedgerAI, we value and respect your privacy. This Privacy Policy outlines how we
              collect, use, store, and protect your personal and business data when you engage with
              our solutions, for your financial planning and analysis using LedgerAI platform. By
              using our services, you agree to the practices described in this policy.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">1. Information We Collect</h2>
            <p className="text-sky-900 mb-4">
              We collect both personal and business information in order to provide our services
              effectively. The types of information we collect include:
            </p>
            
            <div className="ml-4 space-y-4">
              <div>
                <h3 className="font-medium text-sky-800">A. Personal Information:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li><span className="font-medium">Name:</span> Full name of the individual contacting or engaging with us.</li>
                  <li><span className="font-medium">Contact Information:</span> Email address, phone number, and mailing address.</li>
                  <li><span className="font-medium">Account Details:</span> Username and password for accessing the LedgerAI platform.</li>
                  <li><span className="font-medium">Payment Information:</span> Billing details for subscription services, including payment card
                  information (handled securely through a third-party payment processor).</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-sky-800">B. Business Information:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li><span className="font-medium">Company Name:</span> Name of the organization or business using our services.</li>
                  <li><span className="font-medium">Financial Data:</span> Data provided through our LedgerAI platform, including financial
                  records, transaction details, and ERP system data.</li>
                  <li><span className="font-medium">Consulting Data:</span> Information provided during On-Demand CFO Consulting
                  engagements, including financial statements, business strategies, and reports.</li>
                </ul>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">2. How We Use Your Information</h2>
            <p className="text-sky-900 mb-3">
              We collect information for several purposes, primarily to provide, improve, and
              personalize our services. Specifically, we use your information to:
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Provide Services:</span> Deliver and manage the LedgerAI platform and On-Demand CFO
              Consulting Services, including the processing of your financial data, managing
              accounts, and ensuring smooth integration with your systems.</li>
              <li><span className="font-medium">Improve User Experience:</span> Analyze usage trends and feedback to improve the
              functionality of LedgerAI and the quality of our consulting services.</li>
              <li><span className="font-medium">Support and Communication:</span> Respond to your inquiries, provide customer support, and
              communicate with you about updates, product features, and service enhancements.</li>
              <li><span className="font-medium">Billing and Payment:</span> Process payments and manage subscriptions for the services you
              purchase, including generating invoices and receipts.</li>
              <li><span className="font-medium">Legal Compliance:</span> Comply with legal obligations, such as regulatory requirements and
              financial audits, that are applicable to our services.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">3. Data Sharing and Disclosure</h2>
            <p className="text-sky-900 mb-3">
              We are committed to protecting your privacy. We will not share your personal or
              business information except in the following cases:
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Service Providers:</span> We may share data with third-party service providers who assist us
              in operating our services (e.g., payment processors, hosting providers, and software
              vendors). These providers are contractually obligated to safeguard your data and are
              restricted from using it for purposes other than those related to our services.</li>
              <li><span className="font-medium">Legal Requirements:</span> We may disclose information if required by law, regulation, or legal
              process, including to comply with subpoenas, court orders, or government requests.</li>
              <li><span className="font-medium">Business Transfers:</span> In the event of a merger, acquisition, or sale of assets, your
              personal and business information may be transferred as part of the transaction. We will
              notify you of such a change through our website or via email.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">4. Data Security</h2>
            <p className="text-sky-900 mb-3">
              We employ industry-standard security measures to protect your data from unauthorized
              access, alteration, or disclosure. This includes:
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Encryption:</span> Sensitive information, such as payment details, is encrypted during
              transmission using secure protocols (e.g., SSL/TLS).</li>
              <li><span className="font-medium">Access Controls:</span> We restrict access to personal and business data to authorized
              personnel who need it to perform their duties.</li>
              <li><span className="font-medium">Regular Audits:</span> We perform regular security audits to ensure our data protection
              practices are up-to-date and effective.</li>
            </ul>
            <p className="text-sky-900 mt-3">
              While we take reasonable steps to protect your data, no system is completely secure.
              You are encouraged to take precautions when accessing our services, including using
              strong passwords and logging out of your account when not in use.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">5. Retention of Data</h2>
            <p className="text-sky-900">
              We will retain your personal and business information only for as long as necessary to
              fulfill the purposes outlined in this Privacy Policy, including for legal or regulatory
              purposes. Once the data is no longer needed, we will securely delete or anonymize it.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">6. Your Rights and Choices</h2>
            <p className="text-sky-900 mb-3">
              You have certain rights regarding your personal data, which include:
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Access and Correction:</span> You can request access to the personal information we hold
              about you and request corrections if the information is inaccurate or incomplete.</li>
              <li><span className="font-medium">Deletion:</span> You may request the deletion of your personal information, subject to any legal
              obligations we may have to retain the data.</li>
              <li><span className="font-medium">Opt-Out:</span> You can opt out of receiving marketing communications from us by following
              the unsubscribe instructions in our emails or contacting us directly.</li>
              <li><span className="font-medium">Data Portability:</span> You may request a copy of your personal information in a structured,
              commonly used format for transfer to another service provider.</li>
            </ul>
            <p className="text-sky-900 mt-3">
              To exercise these rights, please contact us at info@LedgerAI.com
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">7. Cookies and Tracking Technologies</h2>
            <p className="text-sky-900">
              We use cookies and similar technologies to enhance your experience with our website
              and services. These technologies may track usage patterns, preferences, and other
              details. You can control cookie settings through your browser settings, but please note
              that disabling cookies may affect the functionality of certain services.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">8. International Transfers</h2>
            <p className="text-sky-900">
              If you are located outside of the United States, please be aware that your information
              may be transferred to and stored in servers located in the United States or other
              jurisdictions. By using our services, you consent to the transfer of your data to these
              locations, where privacy laws may differ from those in your country.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">9. Changes to This Privacy Policy</h2>
            <p className="text-sky-900">
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              services, or legal requirements. When we make changes, we will update the "Effective
              Date" at the top of this page. We encourage you to review this policy periodically to stay
              informed about how we protect your data.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">10. Contact Us</h2>
            <p className="text-sky-900">
              If you have any questions, concerns, or requests regarding this Privacy Policy or your
              data, please contact us at info@LedgerAI.com
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;