
import React, { useState, useRef, useEffect } from 'react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Sreelakshmi's AI assistant. Ask me about her skills, education or projects!"
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, loading, isOpen]);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMessage }
    ]);

    setMessage('');
    setLoading(true);

    try {
      const response = await fetch('https://portfolio-react-mndi.onrender.com/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: userMessage })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.reply || 'Request failed');
      }

      setMessages(prev => [
        ...prev,
        { role: 'bot', text: data.reply }
      ]);

    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'bot',
          text: 'Sorry! Unable to connect. Please try again.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '25px',
        right: '25px',
        zIndex: 9999,
        fontFamily: 'Arial, sans-serif'
      }}
    >

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            width: 'min(350px, calc(100vw - 30px))',
            height: 'min(450px, calc(100vh - 110px))',
            backgroundColor: '#1E293B',
            borderRadius: '15px',
            boxShadow: '0 5px 30px rgba(0,0,0,0.4)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            marginBottom: '15px',
            border: '1px solid #334155'
          }}
        >

          {/* Header */}
          <div
            style={{
              backgroundColor: '#020617',
              padding: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #334155'
            }}
          >
            <div className="d-flex align-items-center gap-2">
              <div
                style={{
                  backgroundColor: '#06B6D4',
                  color: '#020617',
                  borderRadius: '50%',
                  width: '35px',
                  height: '35px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}
              >
                AI
              </div>

              <div>
                <div style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>
                  Portfolio Assistant
                </div>
                <small style={{ color: '#22C55E' }}>
                  ● Online
                </small>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '23px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px',
              backgroundColor: '#0F172A'
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent:
                    msg.role === 'user' ? 'flex-end' : 'flex-start',
                  marginBottom: '12px'
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '10px 12px',
                    borderRadius: '12px',
                    backgroundColor:
                      msg.role === 'user' ? '#0891B2' : '#334155',
                    color: '#F8FAFC',
                    fontSize: '13px',
                    lineHeight: '1.5',
                    overflowWrap: 'anywhere',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ color: '#06B6D4', fontSize: '12px' }}>
                AI is typing...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px',
              backgroundColor: '#020617'
            }}
          >
            <input
              type="text"
              placeholder="Ask something..."
              value={message}
              disabled={loading}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') sendMessage();
              }}
              style={{
                flex: 1,
                minWidth: 0,
                backgroundColor: '#1E293B',
                color: 'white',
                border: '1px solid #475569',
                borderRadius: '8px',
                padding: '10px',
                fontSize: '13px',
                outline: 'none'
              }}
            />

            <button
              onClick={sendMessage}
              disabled={!message.trim() || loading}
              style={{
                backgroundColor: '#06B6D4',
                color: '#020617',
                border: 'none',
                borderRadius: '8px',
                padding: '0 13px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: '#06B6D4',
          color: '#020617',
          border: 'none',
          boxShadow: '0 4px 15px rgba(6,182,212,0.4)',
          fontSize: '27px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginLeft: 'auto'
        }}
        aria-label="Toggle chatbot"
      >
        {isOpen ? '×' : '💬'}
      </button>

    </div>
  );
}
