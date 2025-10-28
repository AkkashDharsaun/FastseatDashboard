import React, { useState } from "react";
import axios from "axios";
import { GraduationCap, Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import LinearProgress from "@mui/material/LinearProgress";
const Login = ({ onLogin }) => {
  const [institutionCode, setInstitutionCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Password validation function
  const validatePassword = (password) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
  };

  // ✅ Institution code validation (only numbers)
  const validateInstitutionCode = (code) => {
    const codeRegex = /^[0-9]+$/;
    return codeRegex.test(code);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validation checks
    if (!validateInstitutionCode(institutionCode)) {
      setError("Institution code should only contain numbers.");
      return;
    }

    if (!validatePassword(password)) {
      setError(
        "Password must be at least 6 characters long and include 1 uppercase, 1 lowercase, 1 number, and 1 special character."
      );
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/auth/do_login",
        {
          institute_code: institutionCode,
          password,
        },
        { withCredentials: true }
      );

      if (res.data.message === "Login successful") {
        localStorage.setItem("collegeDbData", JSON.stringify(res.data.dbdata));
        localStorage.setItem("DataStored?", "stored");
        onLogin(true);
        navigate("/dashboard");
      } else {
        setError(res.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response ? err.response.data.message : err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center p-4">
      {isLoading && (
        <div className="fixed top-0 left-0 w-full z-50">
          <LinearProgress
            sx={{
              "& .MuiLinearProgress-bar": {
                backgroundColor: "black", // 🔹 Progress color (moving part)
              },
              backgroundColor: "#e5e5e5", // 🔹 Track color (light gray so black clear ah therium)
            }}
          />
        </div>
      )}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-4 rounded-full">
              <GraduationCap className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            College Dashboard
          </h1>
          <p className="text-gray-600">
            Enter your credentials to access the seat management system
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Institution Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Institution Code
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={institutionCode}
                onChange={(e) => {
                  setInstitutionCode(e.target.value);
                  setError(""); // ✅ clear error when user types
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter institution code"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(""); // ✅ clear error when user types
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Links */}
        <div className="mt-6 flex justify-between text-sm">
          <Link
            to="/register"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Create an account
          </Link>
          <Link
            to="/forgot-password"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
