// components/Chatbot.jsx
'use client';

import { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    setMessages([{ text: "Hello! I'm your Give2Get assistant. I can help you with sharing items, earning tokens, and using all our platform features!", isUser: false }]);
  }, []);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { text: inputMessage, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    const typingMessage = { text: "Thinking...", isUser: false, isTyping: true };
    setMessages(prev => [...prev, typingMessage]);

    // Use SIMPLE RESPONSES INSTANTLY - no API call delay
    const instantResponses = {
      // Token earning questions
      'token': `Token Rewards System:\n\n📚 Books & Education: 50-100 tokens\n🍎 Food & Nutrition: 75-100 tokens\n👕 Clothing & Essentials: 25-75 tokens\n🌿 Environmental Items: 100-200 tokens\n\nTokens are stored on Hedera blockchain and can be redeemed or donated!`,
      'earn': `You earn G2G tokens by sharing items! Here's the reward structure:\n\n• Education materials: 50-100 tokens\n• Food items: 75-100 tokens\n• Clothing: 25-75 tokens\n• Environmental items: 100-200 tokens\n\nShare more to earn more!`,
      'reward': `Token Rewards:\n📚 Education: 50-100 tokens\n🍎 Food: 75-100 tokens\n👕 Clothing: 25-75 tokens\n🌿 Environmental: 100-200 tokens`,
      
      // Platform features
      'marketplace': `Marketplace Features:\n• Browse available items from your community\n• Filter by category (education, food, clothing, environmental)\n• Search for specific items\n• Contact item owners directly\n• View item details and availability`,
      'dashboard': `Your Dashboard:\n• View your shared items and their status\n• See your token balance and earnings\n• Track borrowing requests\n• Manage your profile and settings\n• View your sharing impact statistics`,
      'donate': `Donation Features:\n• Donate your earned tokens to charities\n• Support environmental causes\n• Contribute to education initiatives\n• Help community food banks\n• Track your donation impact`,
      
      // Sharing process
      'share': `How to Share Items:\n1. Go to Dashboard → Click "Share Item"\n2. Select category (education, food, clothing, environmental)\n3. Upload photos and describe your item\n4. Set pickup availability and location\n5. Earn tokens when someone borrows!\n\nCategories: 📚 Education, 🍎 Food, 👕 Clothing, 🌿 Environmental`,
      'list': `To list an item:\n1. Open Dashboard\n2. Click "Share Item"\n3. Choose category and add details\n4. Set availability schedule\n5. Publish to marketplace`,
      
      // Specific categories
      'book': `Books & Education Items:\n• Earn 50-100 tokens per share\n• Include textbooks, novels, educational materials\n• Describe condition and subject matter\n• Great for promoting literacy and learning!`,
      'education': `Education Category:\n• Books, textbooks, learning materials\n• School supplies, educational tools\n• Earn 50-100 tokens\n• Help others learn and grow!`,
      'food': `Food & Nutrition:\n• Non-perishable food items\n• Kitchen equipment\n• Earn 75-100 tokens\n• Help fight food insecurity in your community`,
      'clothing': `Clothing & Essentials:\n• Clothes, shoes, accessories\n• Household essentials\n• Earn 25-75 tokens\n• Perfect for seasonal clothing swaps`,
      'environment': `Environmental Items:\n• Reusable bags, containers\n• Eco-friendly products\n• Gardening supplies\n• Earn 100-200 tokens (highest reward!)\n• Support sustainability`,
      
      // How it works
      'how': `How Give2Get Works:\n1. Share items from your dashboard\n2. Browse the marketplace for items you need\n3. Connect with other community members\n4. Earn tokens for every successful share\n5. Redeem tokens or donate to causes\n\nPlatform Features: Marketplace, Dashboard, Donation portal`,
      'work': `Give2Get connects people who have items to share with those who need them. You earn blockchain tokens for sharing, creating a circular economy that benefits everyone!`,
      
      // What is Give2Get
      'what': `Give2Get is a sustainable sharing platform that rewards users with Hedera blockchain tokens for sharing resources. We have:\n• Marketplace - Browse and share items\n• Dashboard - Manage your sharing activity\n• Donate - Support causes with your tokens\n\nOur mission: Reduce waste, build community, and promote sustainability!`,
      
      // Technology
      'hedera': `We use Hedera Hashgraph blockchain because it's:\n• Fast: 10,000+ transactions per second\n• Eco-friendly: Carbon-negative operations\n• Secure: Enterprise-grade protection\n• Transparent: All token movements are verifiable`,
      'blockchain': `Our blockchain integration ensures:\n• Secure token transactions\n• Transparent sharing records\n• Immutable transaction history\n• Low environmental impact`,
      
      // Getting started
      'start': `Getting Started:\n1. Create your account\n2. Set up your profile\n3. Browse the marketplace\n4. Start sharing items\n5. Earn tokens on every share!\n\nVisit Dashboard to begin sharing!`,
      'begin': `Ready to start? Go to your Dashboard and click "Share Item" to list your first item and start earning tokens!`,

      // General help
      'help': `I can help you with:\n\n🔹 Earning Tokens (education, food, clothing, environmental)\n🔹 Using Marketplace to find items\n🔹 Managing your Dashboard\n🔹 Making Donations with tokens\n🔹 Sharing Process and categories\n🔹 Blockchain Technology we use\n\nWhat would you like to know?`,

      // Greetings
      'hello': `Hello! 👋 I'm your Give2Get assistant. I can help you with:\n\n• Sharing items and earning tokens\n• Using our Marketplace and Dashboard\n• Making donations with your tokens\n• Understanding our token rewards system\n\nWhat would you like to know today?`,
      'hi': `Hi there! I can explain how to earn tokens, use our platform features, or get started with sharing. What interests you most?`
    };

    // INSTANT RESPONSE - No API delay
    setTimeout(() => {
      const lowerMsg = userMessage.text.toLowerCase();
      let response = "I'd love to help you with Give2Get! Could you tell me if you're asking about:\n\n• How to earn tokens (education, food, clothing, environmental)\n• Using the Marketplace, Dashboard, or Donate features\n• The sharing process and categories\n• Our blockchain technology\n\nPlease try rephrasing your question!";

      // Quick keyword matching
      for (const [key, value] of Object.entries(instantResponses)) {
        if (lowerMsg.includes(key) || 
            lowerMsg.includes(key.slice(0, 4)) ||
            (key.length > 5 && lowerMsg.includes(key.slice(0, 5)))) {
          response = value;
          break;
        }
      }

      // Additional fuzzy matching for common typos
      if (response.includes("I'd love to help")) {
        if (lowerMsg.includes('tokn') || lowerMsg.includes('tken') || lowerMsg.includes('tokns')) {
          response = instantResponses['token'];
        } else if (lowerMsg.includes('markt') || lowerMsg.includes('mart')) {
          response = instantResponses['marketplace'];
        } else if (lowerMsg.includes('dashbrd') || lowerMsg.includes('dash')) {
          response = instantResponses['dashboard'];
        } else if (lowerMsg.includes('donat') || lowerMsg.includes('don')) {
          response = instantResponses['donate'];
        } else if (lowerMsg.includes('educat') || lowerMsg.includes('book')) {
          response = instantResponses['education'];
        } else if (lowerMsg.includes('cloth') || lowerMsg.includes('wear')) {
          response = instantResponses['clothing'];
        } else if (lowerMsg.includes('environ') || lowerMsg.includes('eco')) {
          response = instantResponses['environment'];
        }
      }

      // Remove typing indicator and add response
      setMessages(prev => {
        const withoutTyping = prev.filter(msg => !msg.isTyping);
        return [...withoutTyping, { text: response, isUser: false }];
      });
    }, 500); // Small delay for natural feel
  };

  return (
    <div className="chatbot-widget">
      <button 
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        💬
      </button>

      {isOpen && (
        <div className="chatbot-window">
          <div className="chat-header">
            <div className="bot-avatar">🤖</div>
            <div className="header-text">
              <h4>Give2Get Assistant</h4>
              <span className="status">Online</span>
            </div>
            <button 
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.isUser ? 'user-message' : 'bot-message'}`}>
                {!message.isUser && <div className="bot-avatar">🤖</div>}
                <div className="message-bubble">
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask about tokens, marketplace, dashboard..."
              className="message-input"
            />
            <button onClick={sendMessage} className="send-button">
              Send
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .chatbot-widget {
          position: fixed;
          bottom: 20px;
          right: 20px;
          z-index: 1000;
          font-family: Arial, sans-serif;
        }

        .chatbot-toggle {
          background: #00ed64;
          color: #001e2b;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(0, 237, 100, 0.3);
          border: none;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s;
        }

        .chatbot-toggle:hover {
          transform: scale(1.1);
        }

        .chatbot-window {
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 30, 43, 0.2);
          margin-bottom: 15px;
          border: 1px solid #e1e8ed;
          display: flex;
          flex-direction: column;
        }

        .chat-header {
          background: #001e2b;
          color: white;
          padding: 15px;
          border-radius: 16px 16px 0 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .bot-avatar {
          width: 30px;
          height: 30px;
          background: #00ed64;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #001e2b;
          font-size: 16px;
          flex-shrink: 0;
        }

        .header-text {
          flex: 1;
        }

        .header-text h4 {
          margin: 0;
          font-size: 14px;
          font-weight: 600;
        }

        .status {
          font-size: 11px;
          color: #00ed64;
        }

        .chatbot-close {
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 15px;
          background: #f8fafc;
        }

        .message {
          margin: 12px 0;
          display: flex;
          align-items: flex-start;
          gap: 8px;
        }

        .user-message {
          justify-content: flex-end;
        }

        .message-bubble {
          max-width: 80%;
          padding: 12px 16px;
          border-radius: 18px;
          line-height: 1.4;
          font-size: 14px;
          word-wrap: break-word;
          white-space: pre-line;
        }

        .bot-message .message-bubble {
          background: #1e293b;
          color: white;
          border-radius: 18px 18px 18px 4px;
          border: 1px solid #334155;
        }

        .user-message .message-bubble {
          background: #00ed64;
          color: #001e2b;
          border-radius: 18px 18px 4px 18px;
          font-weight: 500;
        }

        .chat-input {
          padding: 15px;
          border-top: 1px solid #e1e8ed;
          display: flex;
          gap: 10px;
          background: white;
          border-radius: 0 0 16px 16px;
        }

        .message-input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 20px;
          outline: none;
          font-size: 14px;
          transition: border-color 0.2s;
          color: #000000; /* FIX: Black text color */
          background: white;
        }

        .message-input::placeholder {
          color: #6b7280; /* FIX: Gray placeholder */
        }

        .message-input:focus {
          border-color: #00ed64;
          color: #000000; /* FIX: Black text when focused */
        }

        .send-button {
          padding: 12px 20px;
          background: #00ed64;
          color: #001e2b;
          border: none;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: background-color 0.2s;
        }

        .send-button:hover {
          background: #00d45a;
        }

        .chat-messages::-webkit-scrollbar {
          width: 6px;
        }

        .chat-messages::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 3px;
        }

        .chat-messages::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}