import React, { useState } from "react";
import "./ExhibitorBooth.css";

function ExhibitorBooth() {
  const initialBooths = [
    { id: "A1", size: "Small", price: "$500", status: "available" },
    { id: "A2", size: "Small", price: "$500", status: "available" },
    { id: "A3", size: "Medium", price: "$900", status: "available" },
    { id: "B1", size: "Medium", price: "$900", status: "occupied" },
    { id: "B12", size: "Large", price: "$1500", status: "reserved" },
    { id: "B3", size: "Medium", price: "$900", status: "available" },
    { id: "C1", size: "Small", price: "$500", status: "available" },
    { id: "C2", size: "Small", price: "$500", status: "available" },
    { id: "C3", size: "Medium", price: "$900", status: "available" },
    { id: "D1", size: "Large", price: "$1500", status: "available" },
    { id: "D2", size: "Large", price: "$1500", status: "available" },
    { id: "D3", size: "Medium", price: "$900", status: "available" },
  ];

  const [booths, setBooths] = useState(initialBooths);
  const [selectedBooth, setSelectedBooth] = useState("B12");
  const [products, setProducts] = useState(
    "AI Solutions, Cloud Software, IoT Devices"
  );
  const [staff, setStaff] = useState(
    "Ali Raza (CEO), Sara Khan (Sales Manager)"
  );
  const [message, setMessage] = useState("");

  const selected = booths.find((b) => b.id === selectedBooth);

  const selectBooth = (booth) => {
    if (booth.status === "occupied") return;
    setSelectedBooth(booth.id);
  };

  const reserveBooth = () => {
    setBooths(
      booths.map((b) =>
        b.id === selectedBooth ? { ...b, status: "reserved" } : b
      )
    );
    setMessage(`Booth ${selectedBooth} reserved successfully!`);
  };

  const saveDetails = (e) => {
    e.preventDefault();
    setMessage("Booth details saved successfully!");
  };

  return (
    <div className="booth-page">

      <h1>Booth Selection & Management</h1>
      <p className="booth-sub">
        Select a booth from the floor plan and manage your booth details.
      </p>

      {message && <div className="booth-msg">{message}</div>}

      <div className="booth-layout">

        {/* Floor Plan */}
        <div className="booth-box">
          <h2>Floor Plan</h2>
          <p className="legend">
            🟢 Available &nbsp; 🟡 Reserved &nbsp; 🔴 Occupied
          </p>

          <div className="booth-grid">
            {booths.map((b) => (
              <button
                key={b.id}
                onClick={() => selectBooth(b)}
                className={`booth-btn ${b.status} ${
                  selectedBooth === b.id ? "selected" : ""
                }`}
              >
                <strong>{b.id}</strong>
                <span>{b.size}</span>
              </button>
            ))}
          </div>
          <p className="entrance">⬆ Main Entrance</p>
        </div>

        {/* Selected Booth */}
        <div className="booth-box">
          <h2>Selected Booth</h2>

          {selected && (
            <>
              <div className="selected-box">
                <h3>Booth {selected.id}</h3>
                <p>Size: {selected.size}</p>
                <p>Price: {selected.price}</p>
                <p>Status: {selected.status}</p>
              </div>

              <ul className="features">
                <li>✔ Premium Location</li>
                <li>✔ Near Main Stage</li>
                <li>✔ Ideal for Networking</li>
              </ul>

              <button className="reserve-btn" onClick={reserveBooth}>
                Reserve Booth
              </button>
            </>
          )}
        </div>
      </div>

      {/* Manage Details */}
      <div className="booth-box full">
        <h2>Manage Booth Details</h2>

        <form onSubmit={saveDetails}>
          <label>Products / Services Showcased</label>
          <textarea
            rows="3"
            value={products}
            onChange={(e) => setProducts(e.target.value)}
          />

          <label>Staff Information</label>
          <textarea
            rows="3"
            value={staff}
            onChange={(e) => setStaff(e.target.value)}
          />

          <button type="submit" className="save-btn">
            Save Details
          </button>
        </form>
      </div>

    </div>
  );
}

export default ExhibitorBooth;