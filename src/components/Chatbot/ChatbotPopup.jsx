import React, { useState, useEffect } from "react";
import "./ChatbotPopup.css";

function ChatbotPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {}
      {!open && (
        <div className="chat-icon" onClick={() => setOpen(true)}>
          💬
        </div>
      )}

      {}
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <span>Venturemond Chatbot</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>

          <div className="chat-body">
            <p>Hi! How can I help you today?</p>
          </div>

          <div className="chat-input">
            <input type="text" placeholder="Type your message..." />
            <button>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatbotPopup;
