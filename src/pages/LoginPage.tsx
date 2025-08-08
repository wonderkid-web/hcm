import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function LoginPage({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (event) => {
    event.preventDefault();
    const username = event.target.username.value.trim();
    const password = event.target.password.value.trim();

    if (username && password) {
      onLogin();
      navigate(from, { replace: true });
    } else {
      alert("Please enter both username and password.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-end p-4"
      style={{ backgroundImage: "url('/signin.png')" }}
    >
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-xl mr-4 lg:mr-16">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div className="relative">
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              className="mt-1 block w-full border  text-gray-700 border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
             <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 mt-5 right-2 flex items-center text-sm text-gray-500 focus:outline-none"
              >
                👤
              </button>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="block w-full border text-gray-700 border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-2 flex items-center text-sm text-gray-500 focus:outline-none"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-400 hover:bg-green-700 text-white font-medium py-2 rounded-md transition"
          >
            Log In
          </button>
        </form>
        <p className="mt-3  text-center text-green-400">kontak admin jika belum memiliki akun</p>
      </div>
    </div>
  );
}
