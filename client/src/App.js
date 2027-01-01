
import React from "react";
import {
  Routes,
  Route,
  useNavigate,
  Navigate,
} from "react-router-dom";

/* ================= PAGES ================= */

import Home from "./pages/Home";
import About from "./pages/about";
import Events from "./pages/events";
import Exhibitors from "./pages/exhibitors";
import Schedule from "./pages/schedule";
import Analytics from "./pages/analytics";
import Contact from "./pages/contact";

/* ================= DASHBOARDS ================= */

import Dashboard from "./pages/Dashboard";
// import Dashboard from "./pages/Dashboard";
// import Dashboard from "./adminDashboard/friendFrontend/ConnectedAdminDashboard";
import ExhibitorDashboard from "./pages/ExhibitorDashboard";
import ExhibitorProfile from "./pages/ExhibitorProfile";
import AttendeeDashboard from "./pages/AttendeeDashboard";
import AttendeeEvent from "./pages/attendeeEvent";

/* ================= AUTH ================= */

import Login from "./components/login";
import Register from "./components/Register";

/* ================= APP ================= */

function App() {
  const navigate = useNavigate();

  // Navigation function
  const onNavigate = (page) => {
    const routeMap = {
      home: "/",
      about: "/about",
      events: "/events",
      schedule: "/schedule",
      exhibitors: "/exhibitors",
      analytics: "/analytics",
      contact: "/contact",

      login: "/login",
      register: "/register",

      dashboard: "/dashboard",

      "exhibitor-dashboard": "/exhibitor-dashboard",
      "exhibitor-profile": "/exhibitor-profile",

      "attendee-login": "/attendee-dashboard",
      "attendee-dashboard": "/attendee-dashboard",
      "attendee-event": "/attendee-event",
    };

    navigate(routeMap[page] || "/");
  };

  // Auth page layout
  const centerStyle =
    "min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-4";

  return (
    <Routes>

      {/* ================= MAIN PAGES ================= */}

      <Route
        path="/"
        element={<Home onNavigate={onNavigate} />}
      />

      <Route
        path="/about"
        element={<About onNavigate={onNavigate} />}
      />

      <Route
        path="/events"
        element={<Events onNavigate={onNavigate} />}
      />

      <Route
        path="/schedule"
        element={<Schedule onNavigate={onNavigate} />}
      />

      <Route
        path="/exhibitors"
        element={<Exhibitors onNavigate={onNavigate} />}
      />

      <Route
        path="/analytics"
        element={<Analytics onNavigate={onNavigate} />}
      />

      <Route
        path="/contact"
        element={<Contact onNavigate={onNavigate} />}
      />

      {/* ================= ADMIN DASHBOARD ================= */}

      <Route
        path="/dashboard"
        element={<Dashboard onNavigate={onNavigate} />}
      />

      {/* ================= EXHIBITOR PORTAL ================= */}

      <Route
        path="/exhibitor-dashboard"
        element={<ExhibitorDashboard onNavigate={onNavigate} />}
      />

      <Route
        path="/exhibitor-profile"
        element={<ExhibitorProfile onNavigate={onNavigate} />}
      />

      {/* ================= ATTENDEE PORTAL ================= */}

      <Route
        path="/attendee-dashboard"
        element={<AttendeeDashboard onNavigate={onNavigate} />}
      />

      <Route
        path="/attendee-event"
        element={<AttendeeEvent onNavigate={onNavigate} />}
      />

      {/* ================= LOGIN ================= */}

      <Route
        path="/login"
        element={
          <div className={centerStyle}>
            <Login
              onSwitch={() => onNavigate("register")}
              onLoginSuccess={() => onNavigate("home")}
            />
          </div>
        }
      />

      {/* ================= REGISTER ================= */}

      <Route
        path="/register"
        element={
          <div className={centerStyle}>
            <Register
              onSwitch={() => onNavigate("login")}
              onRegisterSuccess={() => onNavigate("home")}
            />
          </div>
        }
      />

     

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;
