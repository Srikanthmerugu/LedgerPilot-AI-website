import React, { useState, useEffect, useRef } from 'react';
import { FiMessageSquare, FiSend, FiX } from 'react-icons/fi';


const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! 👋 I'm the LedgerAI assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');

    // Simulate bot response after a short delay
    setTimeout(() => {
      let botResponse = '';
      const lowerInput = inputMessage.toLowerCase();
      
      if (lowerInput.includes('pricing') || lowerInput.includes('cost')) {
        botResponse = "We offer three pricing tiers: Basic ($20K/yr), Professional ($30K/yr), and Enterprise ($40K/yr). Each includes different features and user limits. Would you like me to detail the differences?";
      } else if (lowerInput.includes('demo') || lowerInput.includes('book')) {
        botResponse = "Great! To book a demo, you can call us at 646-732-4328 or visit our contact page. Would you prefer a specific time?";
      } else if (lowerInput.includes('feature') || lowerInput.includes('what can')) {
        botResponse = "Our platform includes AI-powered forecasting, real-time collaboration, scenario modeling, Excel integration, and enterprise-grade security. Which feature interests you most?";
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        botResponse = "Hello! Thanks for reaching out to LedgerAI. How can I assist you today?";
      } else if (lowerInput.includes('about') || lowerInput.includes('story')) {
        botResponse = "LedgerAI was founded in 2021 by a seasoned CFO with over two decades of experience. We combine decades of financial expertise with cutting-edge technology to deliver solutions that truly understand your needs.";
      } else if (lowerInput.includes('service') || lowerInput.includes('solution')) {
        botResponse = "We provide specialized financial analytics for Finance, Sales, HR, and Business Leaders. Our solutions include Advanced FP&A, Revenue Analytics, Workforce Analytics, and Executive Dashboards.";
      } else if (lowerInput.includes('contact') || lowerInput.includes('email') || lowerInput.includes('phone')) {
        botResponse = "You can reach us at 646-732-4328 or info@LedgerAI.com. Our team typically responds within 24 hours. Is there something specific you'd like to discuss?";
      } else if (lowerInput.includes('problem') || lowerInput.includes('solve')) {
        botResponse = "We solve disconnected data sources, manual reporting processes, limited predictive capabilities, and the high cost of enterprise solutions. Our platform integrates all your financial data for better decision-making.";
      } else if (lowerInput.includes('value') || lowerInput.includes('principle')) {
        botResponse = "Our core values are Innovation, Collaboration, Integrity, Excellence, Customer Success, and Continuous Learning. These principles guide everything we do.";
      } else {
        botResponse = "Thanks for your message. For detailed information about our financial planning platform, please contact our team at 646-732-4328 or info@LedgerAI.com. Is there anything specific you'd like to know?";
      }

      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prevMessages => [...prevMessages, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Quick replies for common questions
  const quickReplies = [
    "Tell me about pricing",
    "How do I book a demo?",
    "What features do you offer?",
    "What problems do you solve?"
  ];

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <div className="fixed bottom-5 right-5 z-100">
      {/* Chatbot toggle button */}
      {!isOpen && (
        <button 
          className="bg-blue-600 text-white rounded-full p-5 shadow-lg hover:bg-blue-700 transition-all duration-300 animate-puls"
          onClick={toggleChat}
        >
          <FiMessageSquare size={32} className='animate-pulse' />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="w-80 h-[500px] bg-white rounded-lg shadow-xl flex flex-col">
          {/* Header */}
          <div className="bg-blue-600 text-white rounded-t-lg p-3 flex justify-between items-center">
            <h6 className="font-semibold text-sm">LedgerAI Assistant</h6>
            <button 
              className="text-white hover:text-gray-200 transition-colors"
              onClick={toggleChat}
            >
              <FiX size={20} />
            </button>
          </div>
          
          {/* Messages area */}
          <div className="flex-1 p-3 overflow-y-auto bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex mb-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] rounded-lg p-3 ${
                    message.sender === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white border border-gray-200 text-gray-800'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
            
            {/* Quick reply suggestions */}
            {messages.length <= 2 && (
              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-2">Quick questions you can ask:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      className="text-xs bg-white border border-blue-200 text-blue-600 px-2 py-1 rounded-full hover:bg-blue-50 transition-colors"
                      onClick={() => handleQuickReply(reply)}
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* Input area */}
          <div className="border-t border-gray-200 p-3 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                className="bg-blue-600 text-white rounded-lg px-3 py-2 hover:bg-blue-700 transition-colors flex items-center justify-center"
                onClick={handleSendMessage}
              >
                <FiSend size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;