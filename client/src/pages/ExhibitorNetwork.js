import React, { useState } from "react";
import "./ExhibitorNetwork.css";

function ExhibitorNetwork() {
  const [exhibitors] = useState([
    { id: 1, name: "GlobalTech", booth: "B11", category: "AI & Robotics", contact: "contact@globaltech.com", initial: "G", color: "blue" },
    { id: 2, name: "EcoTrade", booth: "B13", category: "Green Energy", contact: "info@ecotrade.com", initial: "E", color: "green" },
    { id: 3, name: "Innovex", booth: "C2", category: "Smart Devices", contact: "hello@innovex.io", initial: "I", color: "pink" },
    { id: 4, name: "CloudCore", booth: "A3", category: "Cloud Services", contact: "sales@cloudcore.net", initial: "C", color: "purple" },
  ]);

  const [selected, setSelected] = useState(null);

  return (
    <div className="comm-page">
      <div className="comm-header">
        <span className="comm-eyebrow">COLLABORATION</span>
        <h1>Exhibitor Network</h1>
        <p>Interact with neighboring exhibitors and exchange contact info for collaboration.</p>
      </div>

      <div className="network-grid-full">
        {exhibitors.map((ex) => (
          <div key={ex.id} className="ex-card">
            <div className={`ex-logo ${ex.color}`}>{ex.initial}</div>
            <h3>{ex.name}</h3>
            <span className="ex-booth">Booth {ex.booth}</span>
            <p className="ex-category">{ex.category}</p>

            {selected === ex.id ? (
              <div className="ex-contact-box">
                <p>📧 {ex.contact}</p>
                <button className="ex-btn" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
            ) : (
              <button className="ex-btn" onClick={() => setSelected(ex.id)}>
                Exchange Contact
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExhibitorNetwork;