import React from "react";
import "./Sidebar.css";

function Sidebar({ menu = [], active, onSelect, onLogout }) {
  return (
    <aside className="db-sidebar">

      {/* BRAND SECTION */}
      <div className="db-sidebar-header">
        <div className="db-brand-logo">E</div>

        <div className="db-brand-text">
          <h2>EventSphere</h2>
          <p>Event Management</p>
        </div>
      </div>

      {/* SCROLLABLE MENU */}
      <div className="db-sidebar-scroll">

        <p className="db-menu-heading">MAIN MENU</p>

        <nav className="db-nav">
          {menu.map((item, index) => {
            const itemId = item.key || item.id || item.section || index;
            const isActive = active === itemId;

            return (
              <button
                key={itemId}
                type="button"
                className={isActive ? "active" : ""}
                onClick={() => onSelect && onSelect(itemId)}
              >
                <span className="db-nav-icon">
                  {item.icon}
                </span>

                <span className="db-nav-label">
                  {item.label || item.name}
                </span>

                {isActive && (
                  <span className="db-active-indicator"></span>
                )}
              </button>
            );
          })}
        </nav>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="db-sidebar-footer">

        <div className="db-sidebar-tagline">
          <span>✦</span>
          <p>Plan • Organize • Inspire</p>
        </div>

        <button
          type="button"
          className="db-logout"
          onClick={onLogout}
        >
          <span>🚪</span>
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;