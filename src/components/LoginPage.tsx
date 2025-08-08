import React, { useState } from "react";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Proses login di sini
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-sm p-6">
        {/* Language Dropdown */}
        <div className="mb-6">
          <select className="border rounded px-3 py-2 text-sm w-full">
            <option>🇺🇸 English (US)</option>
            <option>🇮🇩 Indonesian</option>
          </select>
        </div>

        <h1 className="text-3xl font-bold mb-2 text-indigo-900">Log in</h1>
        <p className="text-sm mb-4 text-gray-600">
          Have you not registered?{" "}
          <a href="#" className="text-indigo-600 font-medium">
            Contact us
          </a>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="example@gmail.com"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter the password"
                className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-md transition"
          >
            Log In
          </button>
        </form>

        {/* Forgot Password */}
        <div className="text-right mt-4">
          <a href="#" className="text-sm text-indigo-600 font-medium">
            Forgot password?
          </a>
        </div>
      </div>
    </div>
  );
}
