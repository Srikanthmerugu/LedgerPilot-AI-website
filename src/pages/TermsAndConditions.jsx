import { motion } from 'framer-motion';

const TermsAndConditions = () => {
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
            Terms and Conditions
          </motion.h1>
          <motion.p 
            className="text-sky-100"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
             Updated On: September 24, 2025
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
              Welcome to LedgerAI. These Terms and Conditions ("Terms") govern your access to and use of 
              LedgerAI' website, platform, applications, and related services (collectively, the "Services"). 
              By registering for, accessing, or using LedgerAI, you agree to be bound by these Terms. If you 
              do not agree, you must discontinue use of the Services immediately.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">1. Acceptance of Terms</h2>
            <p className="text-sky-900 mb-3">
              By using LedgerAI, you affirm that you are at least 18 years old and legally able to enter into 
              binding agreements. If you are accessing the Services on behalf of a company or organization, you 
              represent that you are authorized to bind that entity to these Terms.
            </p>
            <p className="text-sky-900">
              These Terms, along with our Privacy Policy, form the entire agreement between you and LedgerAI. 
              We may update these Terms periodically, and any changes will be effective upon posting on our website. 
              Continued use of the Services constitutes acceptance of the updated Terms.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">2. Use of Our Services</h2>
            <p className="text-sky-900 mb-3">
              LedgerAI provides an AI-powered financial planning and analytics platform intended for legitimate 
              business use. We grant you a limited, non-exclusive, non-transferable license to use the Services 
              solely for your internal business operations.
            </p>
            
            <div className="ml-4 space-y-4">
              <div>
                <h3 className="font-medium text-sky-800">You agree to:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li>Provide accurate registration details and keep your account credentials secure.</li>
                  <li>Use the Services only in accordance with applicable laws and regulations.</li>
                  <li>Ensure that any data you provide is lawful, accurate, and does not infringe on third-party rights.</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-sky-800">You must not:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li>Copy, modify, reverse-engineer, or attempt to extract source code from the Platform.</li>
                  <li>Use the Services to transmit viruses, malware, or unauthorized code.</li>
                  <li>Interfere with or disrupt the integrity or performance of the Services.</li>
                  <li>Resell, sublicense, or make the Services available to third parties without written authorization.</li>
                </ul>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">3. Subscriptions, Fees, and Payment</h2>
            <p className="text-sky-900 mb-3">
              LedgerAI operates on a subscription basis with tiers such as Starter, Professional, and Enterprise 
              which include Collaborator, Business User and View-Only licenses with the modules as described in our 
              pricing page. LedgerAI gives the option to the clients to sign-up and add additional modules such 
              as Performance Management specific to any department which is not part of the license packages.
            </p>
            <p className="text-sky-900 mb-3">Key terms include:</p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Subscriptions:</span> are billed in advance on an annual basis, as selected during sign-up.</li>
              <li><span className="font-medium">Automatic Renewal:</span> Subscriptions automatically renew unless canceled before the renewal date.</li>
              <li><span className="font-medium">Non-refundable:</span> Fees are non-refundable except as required by law.</li>
              <li><span className="font-medium">Taxes:</span> Prices exclude applicable sales or value-added taxes, which will be added as required.</li>
              <li><span className="font-medium">Price Changes:</span> We reserve the right to modify pricing, effective at the next renewal.</li>
              <li><span className="font-medium">Upgrades/Downgrades:</span> Upgrades take effect immediately and may incur prorated charges. Downgrades apply at the next billing cycle.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">4. Privacy and Data Protection</h2>
            <p className="text-sky-900 mb-3">
              At LedgerAI, we value your privacy. Our collection, use, and storage of your data are governed by 
              our Privacy Policy and is compliant with ISO 27001 and SOC II regulations. For detailed information about 
              the privacy policy, please refer to our Privacy Policy published.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Data Ownership:</span> You retain ownership of the business, financial, or operational data you provide ("Customer Data").</li>
              <li><span className="font-medium">License Grant:</span> By using the Services, you grant us a limited license to host, analyze, and process Customer Data solely to provide the Services.</li>
              <li><span className="font-medium">Security:</span> We use commercially reasonable safeguards to protect Customer Data but cannot guarantee absolute security.</li>
              <li><span className="font-medium">Compliance:</span> You are responsible for ensuring your use of the Services complies with applicable data protection and privacy laws.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">5. AI-Generated Insights Disclaimer</h2>
            <p className="text-sky-900 mb-3">
              LedgerAI uses artificial intelligence to provide forecasts, insights, and recommendations. These 
              outputs are intended for informational purposes only and do not constitute financial, legal, or 
              investment advice.
            </p>
            <p className="text-sky-900 mb-3">You acknowledge and agree that:</p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li>AI outputs may not always be accurate, complete, or predictive.</li>
              <li>Decisions based on LedgerAI outputs remain solely your responsibility.</li>
              <li>LedgerAI shall not be liable for any business, financial, or operational losses arising from reliance on AI-generated insights.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">6. Intellectual Property</h2>
            <p className="text-sky-900 mb-3">
              All intellectual property rights in LedgerAI, including but not limited to software, algorithms, 
              models, trademarks, content, and design, are owned exclusively by us.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li>You may use the Services only as expressly permitted under these Terms.</li>
              <li>You may not copy, distribute, display, or create derivative works from our intellectual property without prior written consent.</li>
              <li>Unauthorized use may result in termination of access and legal action.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">7. Third-Party Services and Integrations</h2>
            <p className="text-sky-900 mb-3">
              LedgerAI may offer integrations with third-party tools such as ERP or CRM systems. These 
              integrations are provided for convenience, but we do not control or endorse third-party services.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li>Your use of third-party services is subject to their terms and conditions.</li>
              <li>We are not liable for the performance, security, or availability of third-party providers.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">8. Availability and Support</h2>
            <p className="text-sky-900 mb-3">
              We aim to provide high availability of the Services, but uninterrupted access cannot be guaranteed.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Planned Maintenance:</span> We may schedule downtime for upgrades, enhancements, or repairs with notice.</li>
              <li><span className="font-medium">Unplanned Outages:</span> Temporary disruptions may occur due to technical failures or external events.</li>
              <li><span className="font-medium">Support:</span> Subscription includes access to standard support. Premium or priority support may be offered under separate terms.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">9. Termination and Suspension</h2>
            <p className="text-sky-900 mb-3">
              LedgerAI and you each reserve the right to terminate the use of the Services.
            </p>
            
            <div className="ml-4 space-y-4">
              <div>
                <h3 className="font-medium text-sky-800">User-Initiated Termination:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li>You may cancel your subscription at any time via your account settings.</li>
                  <li>Your access will continue until the end of the current billing period, after which your account will be closed.</li>
                  <li>Upon termination, you remain responsible for any fees due up to the effective date of cancellation.</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-sky-800">Service-Initiated Termination:</h3>
                <ul className="list-disc list-inside text-sky-900 ml-4 mt-1 space-y-1">
                  <li>We may suspend or terminate your account if you violate these Terms, fail to pay fees, or misuse the Services.</li>
                  <li>Termination results in immediate loss of access. We may retain your data for up to 30 days before deletion.</li>
                  <li>No refunds will be provided unless required by applicable law.</li>
                </ul>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">10. Disclaimers and Service Availability</h2>
            <p className="text-sky-900 mb-3">
              The Services are provided on an "as is" and "as available" basis. While LedgerAI strives for high 
              availability, uninterrupted service cannot be guaranteed.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li><span className="font-medium">Planned Maintenance:</span> We may schedule downtime for upgrades, enhancements, or repairs.</li>
              <li><span className="font-medium">Unplanned Outages:</span> Temporary disruptions may occur due to factors beyond our control.</li>
              <li><span className="font-medium">No Warranty:</span> We disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, or non-infringement.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">11. Limitation of Liability</h2>
            <p className="text-sky-900 mb-3">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, LedgerAI SHALL NOT BE LIABLE FOR ANY INDIRECT, 
              INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF 
              PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM: your access to or use of 
              the Services; unauthorized access or alteration of your data; or any other matter relating to the Services.
            </p>
            <p className="text-sky-900">
              In no event shall our total liability exceed the amount you paid to LedgerAI for Services during 
              the 12 months prior to the claim.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">12. Indemnification</h2>
            <p className="text-sky-900">
              You agree to indemnify and hold harmless LedgerAI, its affiliates, employees, and contractors from 
              and against any claims, damages, liabilities, or expenses arising from your use or misuse of the 
              Services, violation of these Terms, or breach of applicable laws.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">13. Governing Law and Dispute Resolution</h2>
            <p className="text-sky-900 mb-3">
              These Terms are governed by and construed under the laws of the State of Texas, without regard to 
              conflict of law principles.
            </p>
            <ul className="list-disc list-inside text-sky-900 ml-4 space-y-2">
              <li>Any disputes shall be resolved exclusively in the state or federal courts located in Texas.</li>
              <li>You consent to personal jurisdiction and venue in such courts.</li>
              <li>Before litigation, both parties agree to attempt resolution through good-faith negotiation or mediation.</li>
            </ul>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">14. Changes to Terms</h2>
            <p className="text-sky-900">
              We may update these Terms periodically. Changes will be effective upon posting to our website. You are 
              encouraged to review the Terms regularly. Continued use of LedgerAI after changes means you accept 
              the updated Terms.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <h2 className="text-xl font-semibold text-sky-800 mb-3 border-l-4 border-blue-500 pl-3">15. Contact Us</h2>
            <p className="text-sky-900">
              For questions about these Terms, please contact:
            </p>
            <p className="text-sky-900 font-medium mt-2">Email: info@LedgerAI.com</p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TermsAndConditions;