import React, { useState } from "react";

function Register({ onSwitch, onRegisterSuccess }) {
  const [role, setRole] = useState("Organizer");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    companyName: "",
    phone: "",
    description: "",
    products: "",
    logo: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      email: form.email,
      password: form.password,
      role: role.toLowerCase(),
    };

    if (role === "Exhibitor") {
      payload.companyName = form.companyName;
      payload.phone = form.phone;
      payload.description = form.description;
      payload.products = form.products;
      payload.logo = form.logo;
    }

    console.log(payload);
    if (onRegisterSuccess) onRegisterSuccess(payload);
  };

  return (
    <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl grid md:grid-cols-2 overflow-hidden border border-purple-200">

      {/* LEFT SIDE */}
      <div
        className="text-white p-8 relative flex flex-col justify-between bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(15, 13, 36, 0.92), rgba(124, 58, 237, 0.85)), url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80')",
        }}
      >
        <div>
          <div className="text-center">
            <div className="text-4xl mb-2">💠</div>
            <h1 className="text-3xl font-bold tracking-wide">
              Event<span className="text-pink-300">Sphere</span>
            </h1>
            <p className="text-center text-purple-200 mt-1 text-xs tracking-wide">
              Connect • Participate • Grow
            </p>
          </div>

          <h2 className="text-3xl font-bold mt-8 leading-tight">
            Join <span className="text-pink-300">EventSphere!</span>
          </h2>

          <p className="mt-3 text-purple-100 text-sm leading-relaxed">
            Be a part of Conferences, Exhibitions and More...
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-9 h-9 flex items-center justify-center rounded-full">📅</span>
              <div>
                <p className="font-semibold">Organize</p>
                <p className="text-purple-200 text-xs">& Manage Events</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-9 h-9 flex items-center justify-center rounded-full">👥</span>
              <div>
                <p className="font-semibold">Attend</p>
                <p className="text-purple-200 text-xs">& Explore Events</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm p-2.5 rounded-xl border border-white/10">
              <span className="bg-purple-600 w-9 h-9 flex items-center justify-center rounded-full">🏪</span>
              <div>
                <p className="font-semibold">Exhibit</p>
                <p className="text-purple-200 text-xs">& Showcase Your Business</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-purple-200 italic">
          Together for a Smarter Event Experience
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="bg-white p-8 flex flex-col justify-center">

        {/* TOP ROLE BUTTONS */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {["📅 Organizer", "👥 Attendee", "🏪 Exhibitor"].map((r) => {
            const name = r.split(" ")[1];
            return (
              <button
                key={name}
                type="button"
                onClick={() => setRole(name)}
                className={`border p-2.5 rounded-xl text-xs font-semibold transition ${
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
        <div className="text-center mb-5">
          <div className="text-3xl mb-1">👤➕</div>
          <h2 className="text-2xl font-bold text-gray-900">
            Create Your Account
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Get started with EventSphere
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* BASIC FIELDS */}
          <label className="block mb-1 text-xs font-medium text-gray-700">Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Full Name"
            required
            className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />

          <label className="block mb-1 text-xs font-medium text-gray-700">Email Address</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Email Address"
            required
            className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />

          <label className="block mb-1 text-xs font-medium text-gray-700">Password</label>
          <div className="relative mb-3">
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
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

          <label className="block mb-1 text-xs font-medium text-gray-700">Confirm Password</label>
          <div className="relative mb-3">
            <input
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              required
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

          {/* EXHIBITOR EXTRA FIELDS */}
          {role === "Exhibitor" && (
            <>
              <label className="block mb-1 text-xs font-medium text-gray-700">Company Name</label>
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                type="text"
                placeholder="Company Name"
                required
                className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />

              <label className="block mb-1 text-xs font-medium text-gray-700">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="text"
                placeholder="Phone Number"
                required
                className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />

              <label className="block mb-1 text-xs font-medium text-gray-700">Description</label>
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                type="text"
                placeholder="Description"
                className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />

              <label className="block mb-1 text-xs font-medium text-gray-700">Products</label>
              <input
                name="products"
                value={form.products}
                onChange={handleChange}
                type="text"
                placeholder="Products"
                className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />

              <label className="block mb-1 text-xs font-medium text-gray-700">Logo</label>
              <input
                name="logo"
                value={form.logo}
                onChange={handleChange}
                type="text"
                placeholder="Logo"
                className="w-full border border-purple-200 bg-purple-50 p-2.5 rounded-xl mb-3 outline-none focus:ring-2 focus:ring-purple-500 text-sm"
              />
            </>
          )}

          {/* ROLE SELECT */}
          <div className="mb-4">
            <p className="text-xs font-medium text-gray-700 mb-2">
              Select Your Role <span className="text-red-500">*</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["📅 Organizer", "👥 Attendee", "🏪 Exhibitor"].map((r) => {
                const name = r.split(" ")[1];
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setRole(name)}
                    className={`border p-2 rounded-xl text-xs font-semibold transition ${
                      role === name
                        ? "border-purple-700 bg-purple-100 text-purple-800 shadow-sm"
                        : "border-purple-100 bg-purple-50 text-gray-700 hover:border-purple-300"
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-700 to-pink-500 hover:from-purple-800 hover:to-pink-600 text-white font-semibold p-2.5 rounded-xl shadow-md transition text-sm"
          >
            👤➕ Register
          </button>
        </form>

        <label className="flex items-start gap-2 text-[11px] text-gray-600 mt-4">
          <input type="checkbox" className="accent-purple-700 mt-0.5" />
          I agree to the Terms & Conditions and Privacy Policy
        </label>

        <p className="text-center text-xs text-gray-600 mt-4">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitch}
            className="text-purple-700 font-bold cursor-pointer hover:underline"
          >
            Login
          </button>
        </p>

        <p className="text-center text-xs text-gray-500 mt-3">
          <button
            type="button"
            onClick={onRegisterSuccess}
            className="hover:underline"
          >
            ← Back to Home
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;