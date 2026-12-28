import React, { useState } from "react";
import "./ExhibitorMessages.css";

function ExhibitorMessages() {
  const contacts = [
    { id: 1, name: "Event Admin / Organizer", role: "Admin", initial: "A", online: true },
    { id: 2, name: "GlobalTech (Booth B11)", role: "Neighboring Exhibitor", initial: "G", online: true },
    { id: 3, name: "EcoTrade (Booth B13)", role: "Neighboring Exhibitor", initial: "E", online: false },
  ];

  const initialChats = {
    1: [
      { from: "them", text: "Welcome to Tech Expo 2027! Your booth B12 is confirmed.", time: "10:00 AM" },
      { from: "me", text: "Thank you! What is the setup time on Jan 15?", time: "10:15 AM" },
      { from: "them", text: "Setup starts at 7:00 AM. Please bring your registration pass.", time: "10:20 AM" },
    ],
    2: [
      { from: "them", text: "Hi neighbor! We are in B11 next to you.", time: "11:00 AM" },
      { from: "me", text: "Hello! Great to connect. Let's collaborate!", time: "11:10 AM" },
    ],
    3: [
      { from: "them", text: "Hello from EcoTrade. Wish you a great expo!", time: "Yesterday" },
    ],
  };

  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [chats, setChats] = useState(initialChats);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { from: "me", text: input, time: "Just now" };
    setChats({
      ...chats,
      [selectedContact.id]: [...(chats[selectedContact.id] || []), newMsg],
    });
    setInput("");
  };

  return (
    <div className="comm-page">
      <div className="comm-header">
        <span className="comm-eyebrow">COMMUNICATION HUB</span>
        <h1>Messages</h1>
        <p>Communicate with organizers/admins or connect with neighboring exhibitors.</p>
      </div>

      <div className="chat-layout">
        {/* Contacts List */}
        <div className="chat-contacts">
          <h2>Contacts</h2>
          {contacts.map((c) => (
            <div
              key={c.id}
              className={`contact-item ${selectedContact.id === c.id ? "active" : ""}`}
              onClick={() => setSelectedContact(c)}
            >
              <div className="contact-avatar">{c.initial}</div>
              <div className="contact-info">
                <h3>{c.name}</h3>
                <span>{c.role}</span>
              </div>
              {c.online && <span className="online-dot"></span>}
            </div>
          ))}
        </div>

        {/* Chat Window */}
        <div className="chat-window">
          <div className="chat-top">
            <div className="contact-avatar">{selectedContact.initial}</div>
            <div>
              <h3>{selectedContact.name}</h3>
              <span>{selectedContact.role}</span>
            </div>
          </div>

          <div className="chat-messages">
            {(chats[selectedContact.id] || []).map((msg, index) => (
              <div key={index} className={`chat-bubble ${msg.from === "me" ? "mine" : "theirs"}`}>
                <p>{msg.text}</p>
                <small>{msg.time}</small>
              </div>
            ))}
          </div>

          <form className="chat-input-box" onSubmit={handleSend}>
            <input
              type="text"
              placeholder={`Message ${selectedContact.name}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ExhibitorMessages;