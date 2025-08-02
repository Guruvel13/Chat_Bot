import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import '../styles/Chatbot.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Generate session ID for new chat
    setSessionId(Math.random().toString(36).substring(7));
    
    // Add welcome message
    setMessages([
      {
        message: "Hello! I'm your shopping assistant. How can I help you today?",
        response: "",
        type: "bot",
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  }, []);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      message: inputMessage,
      response: "",
      type: "user",
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await axios.post('/api/chat/send', {
        message: inputMessage,
        sessionId: sessionId
      });

      const botMessage = {
        message: "",
        response: response.data.response,
        type: "bot",
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        message: "",
        response: "Sorry, I'm having trouble processing your request. Please try again.",
        type: "bot",
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>Shopping Assistant</h2>
        <p>Ask me about products, categories, or shopping assistance</p>
      </div>
      
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.type}`}>
            <div className="message-content">
              {msg.type === 'user' ? (
                <div className="user-message">
                  <span>{msg.message}</span>
                  <small>{msg.timestamp}</small>
                </div>
              ) : (
                <div className="bot-message">
                  <div className="bot-avatar">🤖</div>
                  <div className="bot-text">
                    <span>{msg.response || msg.message}</span>
                    <small>{msg.timestamp}</small>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="message bot">
            <div className="message-content">
              <div className="bot-message">
                <div className="bot-avatar">🤖</div>
                <div className="bot-text">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="chat-input">
        <div className="input-container">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here..."
            disabled={loading}
          />
          <button 
            onClick={sendMessage}
            disabled={loading || !inputMessage.trim()}
            className="send-button"
          >
            {loading ? '⏳' : '➤'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot; 