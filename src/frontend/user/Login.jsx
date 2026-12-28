import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const USERS_KEY = "electronic_users";
const CURRENT_USER_KEY = "electronic_current_user";

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

// Hash Password
async function hashPassword(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error(
      "Secure password hashing is unavailable. Run this app on localhost or HTTPS."
    );
  }

  const encoder = new TextEncoder();

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: encoder.encode(salt),
      iterations: 100000,
      hash: "SHA-256",
    },
    key,
    256
  );

  return Array.from(new Uint8Array(bits), (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("");
}

export default function Auth({ initialMode = "login" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";

  const [isLogin] = useState(initialMode === "login");
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Use at least 6 characters";
    }

    if (!isLogin) {
      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save Current User and go back
  const signIn = (user) => {
    const safeUser = {
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      address: user.address || "",
    };

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));

    // ប្រាប់ Navbar
    window.dispatchEvent(new Event("userUpdated"));

    navigate(redirectTo, { replace: true });
  };

  // Login / Register
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const email = formData.email.trim().toLowerCase();
      const users = readUsers();

      // ==================== LOGIN ====================
      if (isLogin) {
        const user = users.find((item) => item.email === email);

        if (!user) {
          setMessage("Account not found. Please register first.");
          return;
        }

        const passwordHash = await hashPassword(formData.password, user.salt);

        if (passwordHash !== user.passwordHash) {
          setMessage("Incorrect email or password.");
          return;
        }

        signIn(user);
      }

      // ==================== REGISTER ====================
      else {
        const existingUser = users.some((item) => item.email === email);

        if (existingUser) {
          setMessage("This email is already registered. Please sign in.");
          return;
        }

        const salt = crypto.randomUUID();
        const passwordHash = await hashPassword(formData.password, salt);

        const newUser = {
          id: Date.now(),
          name: formData.name.trim(),
          email,
          salt,
          passwordHash,
        };

        // Save Registered User
        localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

        // ===== Auto Login បន្ទាប់ពី Sign up =====
        signIn(newUser);
      }
    } catch (error) {
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle Login / Register
  const toggleForm = () => {
    navigate(isLogin ? "/register" : "/login", { state: location.state });
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border ${
      errors[field]
        ? "border-red-500 focus:ring-red-500"
        : "border-gray-300 focus:ring-indigo-500"
    } focus:outline-none focus:ring-2 transition`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6 text-center">
            <h1 className="text-2xl font-bold text-white">
              {isLogin ? "Login" : "Sign up"}
            </h1>
            <p className="text-indigo-100 mt-1 text-sm">
              {isLogin ? "Access your account" : "Sign up to get started"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {/* Name */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className={inputClass("name")}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                )}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={inputClass("password")}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={inputClass("confirmPassword")}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition disabled:opacity-60"
            >
              {isSubmitting ? "Please wait..." : "Submit"}
            </button>

            {/* Error Message */}
            {message && (
              <p className="text-center text-sm font-medium text-red-600">
                {message}
              </p>
            )}

            <p className="text-xs text-gray-500 text-center">
              Demo authentication: account data is stored only in this browser.
            </p>
          </form>

          {/* Toggle Login / Signup */}
          <div className="px-8 pb-8 text-center">
            <p className="text-sm text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={toggleForm}
                className="text-indigo-600 hover:text-indigo-800 font-semibold"
              >
                {isLogin ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}