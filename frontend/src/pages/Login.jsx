import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Navigate } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { login, isLoggingIn, error } = useAuthStore();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData);

    // ✅ Reload page after successful login
    // Navigate("/");
    window.location.reload();
    
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl w-96 shadow-lg"
      >
        <h2 className="text-2xl text-white font-bold text-center mb-6">
          ChronicleMap Login
        </h2>

        {error && (
          <p className="text-red-400 text-sm text-center mb-4">{error}</p>
        )}

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white outline-none"
          value={formData.email}
          onChange={handleChange}
        />

        {/* Password */}
        <div className="relative mb-6">
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            required
            className="w-full p-3 rounded bg-gray-700 text-white outline-none"
            value={formData.password}
            onChange={handleChange}
          />

          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 cursor-pointer text-gray-400 text-sm"
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button
          disabled={isLoggingIn}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded disabled:opacity-50"
        >
          {isLoggingIn ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
