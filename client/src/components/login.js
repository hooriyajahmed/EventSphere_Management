import React, { useState } from "react";

function Login({ onSwitch, onLoginSuccess }) {
  const [role, setRole] = useState("Organizer");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-y-auto border border-purple-200">

      {/* LEFT SIDE */}
      <div
        className="text-white p-6 md:p-8 relative flex flex-col justify-between bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(15, 13, 36, 0.92), rgba(124, 58, 237, 0.85)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80')",
        }}
      >
        <div>
          <div className="text-center">
            <div className="text-3xl mb-2">💠</div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-wide">
              Event<span className="text-pink-300">Sphere</span>
            </h1>
            <p className="text-center text-purple-200 mt-1 text-xs tracking-wide">
              Connect • Participate • Grow
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mt-6 leading-tight">
            Your <span className="text-pink-300">Events.</span>
            <br />
            Our Platform.
          </h2>

          <p className="mt-2 text-purple-100 text-sm leading-relaxed">
            Discover, Manage and Be a Part of Amazing Events
          </p>

          <div className="mt-5 space-y-2.5 text-sm">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-8 h-8 flex items-center justify-center rounded-full">
                📅
              </span>
              <p>Explore Events</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-8 h-8 flex items-center justify-center rounded-full">
                👥
              </span>
              <p>Connect with Community</p>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-8 h-8 flex items-center justify-center rounded-full">
                🏆
              </span>
              <p>Grow Your Network</p>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-xs text-purple-200 italic">
          🎤 Live Event Stage • Together for a Smarter Experience
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-white p-6 md:p-8 flex flex-col justify-center">
        {/* ROLE BUTTONS */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {["📅 Organizer", "👥 Attendee", "🏢 Exhibitor"].map((r) => {
            const name = r.split(" ")[1];
            return (
              <button
                key={name}
                type="button"
                onClick={() => setRole(name)}
                className={`border p-2 rounded-xl text-[11px] sm:text-xs font-semibold transition ${
                  role === name
                    ? "border-purple-700 bg-gradient-to-r from-purple-700 to-pink-500 text-white shadow-md"
                    : "border-purple-100 bg-purple-50 text-gray-700 hover:border-purple-300"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>

        {/* HEADING */}
        <div className="text-center mb-4">
          <div className="text-2xl mb-1">📅✨</div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">
            Welcome Back!
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Login to your EventSphere account
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLoginSuccess && onLoginSuccess();
          }}
        >
          <label className="block mb-1 text-xs font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Email Address"
            className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />

          <label className="block mb-1 text-xs font-medium text-gray-700">
            Password
          </label>
          <div className="relative mb-3">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full border border-purple-200 bg-purple-50 p-2.5 pr-10 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 text-sm"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <div className="flex justify-between items-center text-xs mb-4">
            <label className="flex items-center gap-1.5 text-gray-600">
              <input type="checkbox" className="accent-purple-700" />
              Remember Me
            </label>
            <span className="text-purple-700 font-medium cursor-pointer hover:underline">
              Forgot Password?
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-700 to-pink-500 hover:from-purple-800 hover:to-pink-600 text-white font-semibold p-2.5 rounded-xl shadow-md transition text-sm"
          >
            ➔ Login
          </button>
        </form>

        {/* SWITCH TO REGISTER */}
        <p className="text-center text-xs text-gray-600 mt-4">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={onSwitch}
            className="text-purple-700 font-bold cursor-pointer hover:underline"
          >
            Register
          </button>
        </p>

        {/* BACK TO HOME */}
        <p className="text-center text-xs text-gray-500 mt-2">
          <button
            type="button"
            onClick={onLoginSuccess}
            className="hover:underline"
          >
            ← Back to Home
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;