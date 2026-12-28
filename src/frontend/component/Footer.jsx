
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer no-print">

      <div className="footer-container">

        {/* STORE */}
        <div>
          <h2>
            My<span>Store</span>
          </h2>

          <p>Your best online shopping destination.</p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/about">About Us</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* CONTACT US */}
        <div>
          <h3>Contact Us</h3>

          <p>Email: mystore@gmail.com</p>
          <p>Phone: 012 345 678</p>
          <p>Phnom Penh, Cambodia</p>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3>Follow Us</h3>

          <a href="#">Facebook</a>
          <a href="#">Telegram</a>
          <a href="#">Instagram</a>
        </div>

      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        © 2026 MyStore. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
