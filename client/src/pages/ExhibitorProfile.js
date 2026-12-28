import React, { useState } from "react";
import "./ExhibitorProfile.css";

function ExhibitorProfile() {
  const [profile, setProfile] = useState({
    companyName: "TechNova Ltd.",
    industry: "Information Technology",
    description:
      "IT Solutions & Software Development company specializing in AI, Cloud and IoT products for modern enterprises.",
    email: "info@technova.com",
    phone: "+92 300 1234567",
    website: "www.technova.com",
    city: "Karachi, Pakistan",
    address: "Suite 402, Business Avenue, Shahrah-e-Faisal, Karachi",
    contactPerson: "Ali Raza (CEO)",
    logo: "T",
    productsServices: "AI Solutions, Cloud Software, IoT Devices, Mobile Apps",
    documents: [
      { name: "Company_Registration.pdf", size: "1.2 MB" },
      { name: "Tax_Certificate.pdf", size: "540 KB" },
    ],
  });

  const [editMode, setEditMode] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [newDoc, setNewDoc] = useState(null);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditMode(false);
    setSavedMsg("✅ Profile updated successfully!");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  const handleDocUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfile({
      ...profile,
      documents: [
        ...profile.documents,
        { name: file.name, size: Math.round(file.size / 1024) + " KB" },
      ],
    });
    setNewDoc(file.name);
  };

  const removeDoc = (index) => {
    setProfile({
      ...profile,
      documents: profile.documents.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="profile-content">

      {/* ================= HEADER ================= */}
      <div className="profile-header">
        <div className="profile-header-text">
          <span className="profile-eyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>Manage your company profile, products/services and required documents.</p>
        </div>

        <div className="profile-header-actions">
          {!editMode ? (
            <button
              type="button"
              className="edit-profile-btn"
              onClick={() => setEditMode(true)}
            >
              ✏️ Edit Profile
            </button>
          ) : (
            <button
              type="button"
              className="cancel-profile-btn"
              onClick={() => setEditMode(false)}
            >
              ✕ Cancel
            </button>
          )}
        </div>
      </div>

      {savedMsg && <div className="saved-msg">{savedMsg}</div>}

      {/* ================= STATUS BANNER ================= */}
      <div className="completion-banner">
        <div className="completion-left">
          <div className="completion-icon">✔</div>
          <div>
            <strong>Profile Status: Complete</strong>
            <p>Your exhibitor profile is verified and visible to the organizer.</p>
          </div>
        </div>
        <span className="status-complete">✔ Verified Exhibitor</span>
      </div>

      {/* ================= FORM GRID ================= */}
      <form className="profile-grid" onSubmit={handleSave}>

        {/* ---------- LEFT: Company Info ---------- */}
        <div className="profile-card">
          <div className="card-head">
            <div className="card-head-icon">🏢</div>
            <div>
              <h2>Company Information</h2>
              <p>Basic details shown on your public exhibitor listing</p>
            </div>
          </div>

          <div className="logo-upload">
            <div className="logo-mark big">{profile.logo}</div>
            <div className="logo-upload-info">
              <strong>Company Logo</strong>
              <p>Square PNG/JPG — max 2MB</p>
              <button type="button" className="upload-logo-btn">
                📤 Upload Logo
              </button>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label>Company Name *</label>
              <input
                name="companyName"
                value={profile.companyName}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field">
              <label>Industry</label>
              <input
                name="industry"
                value={profile.industry}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field full">
              <label>Company Description *</label>
              <textarea
                name="description"
                rows="3"
                value={profile.description}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field full">
              <label>Products / Services *</label>
              <textarea
                name="productsServices"
                rows="2"
                value={profile.productsServices}
                onChange={handleChange}
                disabled={!editMode}
              />
              <small>Comma separated — shown on your booth listing</small>
            </div>
          </div>
        </div>

        {/* ---------- RIGHT: Contact Info ---------- */}
        <div className="profile-card">
          <div className="card-head">
            <div className="card-head-icon">📞</div>
            <div>
              <h2>Contact Information</h2>
              <p>How organizers and visitors can reach you</p>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label>Email *</label>
              <input
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field">
              <label>Phone *</label>
              <input
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field">
              <label>Website</label>
              <input
                name="website"
                value={profile.website}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field">
              <label>City</label>
              <input
                name="city"
                value={profile.city}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field full">
              <label>Address</label>
              <input
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-field full">
              <label>Contact Person</label>
              <input
                name="contactPerson"
                value={profile.contactPerson}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>
          </div>
        </div>

        {/* ---------- Documents ---------- */}
        <div className="profile-card full-width">
          <div className="card-head">
            <div className="card-head-icon">📄</div>
            <div>
              <h2>Required Documents</h2>
              <p>Upload your registration & verification documents (PDF/JPG)</p>
            </div>
          </div>

          <div className="doc-list">
            {profile.documents.map((doc, index) => (
              <div className="doc-item" key={index}>
                <div className="doc-icon">📎</div>
                <div className="doc-info">
                  <strong>{doc.name}</strong>
                  <small>{doc.size}</small>
                </div>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeDoc(index)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="doc-upload">
            <label className="upload-label">
              📤 Upload New Document
              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleDocUpload}
                hidden
              />
            </label>
            {newDoc && (
              <span className="uploaded-ok">✔ Uploaded: {newDoc}</span>
            )}
          </div>
        </div>

        {/* ---------- Save Bar ---------- */}
        {editMode && (
          <div className="save-bar full-width">
            <button
              type="button"
              className="cancel-save-btn"
              onClick={() => setEditMode(false)}
            >
              Cancel
            </button>
            <button type="submit" className="save-btn">
              💾 Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

export default ExhibitorProfile;