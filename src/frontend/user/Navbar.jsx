import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { products } from "../data/ProductsData";
import logo from "./logo.png";
import "./Navbar.css";

const CURRENT_USER_KEY = "electronic_current_user";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/products" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
  } catch {
    return null;
  }
}

function Navbar() {
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const location = useLocation();
  const navigate = useNavigate();
  const categoriesRef = useRef(null);
  const profileRef = useRef(null);

  // GET CATEGORIES
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].filter(Boolean);

  // UPDATE CURRENT USER (Login / Logout)
  useEffect(() => {
    const updateUser = () => {
      setCurrentUser(getCurrentUser());
    };

    updateUser();

    window.addEventListener("storage", updateUser);
    window.addEventListener("userUpdated", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("userUpdated", updateUser);
    };
  }, []);

  // UPDATE SHOPPING BAG COUNT
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(
        localStorage.getItem("electronic_cart") || "[]"
      );

      const total = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      );

      setCartCount(total);
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  // CLOSE DROPDOWNS WHEN CLICK OUTSIDE
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target)
      ) {
        setCategoriesOpen(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // CLOSE ALL MENUS
  const closeAllMenus = () => {
    setProfileOpen(false);
    setCategoriesOpen(false);
    setMenuOpen(false);
  };

  // SIGN OUT
  const handleSignOut = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
    setProfileOpen(false);
    window.dispatchEvent(new Event("userUpdated"));
    navigate("/");
  };

  // SEARCH
  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.trim()) return;

    navigate(`/products?search=${encodeURIComponent(search.trim())}`);

    setSearch("");
    closeAllMenus();
  };

  return (
    <nav className="navbar no-print">
      {/* LOGO */}
      <Link to="/" className="navbar-logo" onClick={closeAllMenus}>
        <div className="logo-info">
          <img src={logo} alt="ElectroShop Logo" />
          <div className="logo-text">
            <h2>
              Electro<span>STORE</span>
            </h2>
            <small>POWER YOUR DIGITAL WORLD</small>
          </div>
        </div>
      </Link>

      {/* NAVIGATION LINKS */}
      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={
                location.pathname === link.path ? "active-link" : ""
              }
              onClick={closeAllMenus}
            >
              {link.name}
            </Link>
          </li>
        ))}

        {/* CATEGORIES */}
        <li className="nav-categories" ref={categoriesRef}>
          <button
            type="button"
            className={`categories-btn ${categoriesOpen ? "active" : ""}`}
            onClick={() => setCategoriesOpen((prev) => !prev)}
            aria-expanded={categoriesOpen}
          >
            Categories
            <span className={`arrow ${categoriesOpen ? "open" : ""}`}>
              ▼
            </span>
          </button>

          {categoriesOpen && (
            <div className="categories-dropdown">
              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  onClick={closeAllMenus}
                >
                  {category}
                </Link>
              ))}

              <Link
                to="/products"
                className="view-all"
                onClick={closeAllMenus}
              >
                View All Products
              </Link>
            </div>
          )}
        </li>
      </ul>

      {/* RIGHT SIDE */}
      <div className="navbar-right">
        {/* SEARCH */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" aria-label="Search">
            <span className="material-symbols-outlined">search</span>
          </button>
        </form>

        {/* SHOPPING BAG */}
        <Link
          to="/cart"
          className="cart-btn"
          onClick={closeAllMenus}
          aria-label="Shopping Bag"
        >
          <span className="material-symbols-outlined">shopping_bag</span>
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </Link>

        {/* PROFILE */}
        <div className="profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className={`profile-btn ${profileOpen ? "selected" : ""}`}
            onClick={() => setProfileOpen(!profileOpen)}
            aria-expanded={profileOpen}
          >
            {currentUser ? (
              <>
                <span className="user-name-short">
                  {currentUser.name?.split(" ")[0] || "User"}
                </span>
                <span className="profile-avatar-small">
                  {currentUser.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
              </>
            ) : (
              <>
                <span>Account</span>
                <span className="material-symbols-outlined">
                  account_circle
                </span>
              </>
            )}
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              {currentUser ? (
                // ==================== LOGGED IN ====================
                <>
                  <div className="profile-header">
                    <div className="profile-avatar logged-in">
                      <span>
                        {currentUser.name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                    <div>
                      <h3>{currentUser.name}</h3>
                      <p>{currentUser.email}</p>
                      <span className="user-badge">Customer</span>
                    </div>
                  </div>

                  <div className="profile-content">
                    <Link
                      to="/profile"
                      className="profile-link"
                      onClick={closeAllMenus}
                    >
                      <span className="material-symbols-outlined">person</span>
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="profile-link"
                      onClick={closeAllMenus}
                    >
                      <span className="material-symbols-outlined">
                        history
                      </span>
                      My Orders & History
                    </Link>
                  </div>

                  <div className="profile-footer">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="signout-btn"
                    >
                      <span className="material-symbols-outlined">
                        logout
                      </span>
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                // ==================== GUEST ====================
                <>
                  <div className="profile-header">
                    <div className="profile-avatar">
                      <span className="material-symbols-outlined">
                        person
                      </span>
                    </div>
                    <div>
                      <h3>Welcome</h3>
                      <p>Guest User</p>
                    </div>
                  </div>

                  <div className="profile-content">
                    <Link
                      to="/login"
                      className="login-btn"
                      onClick={closeAllMenus}
                    >
                      Login / Sign In
                    </Link>

                    <Link
                      to="/register"
                      className="register-btn"
                      onClick={closeAllMenus}
                    >
                      Create New Account
                    </Link>
                  </div>

                  <div className="profile-footer">
                    <Link
                      to="/orders"
                      onClick={closeAllMenus}
                      className="track-order"
                    >
                      Track My Orders
                      <span className="track-arrow">→</span>
                      <span className="material-symbols-outlined">
                        add_shopping_cart
                      </span>
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setCategoriesOpen(false);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "X" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;