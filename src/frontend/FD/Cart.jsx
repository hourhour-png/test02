import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { addOrder } from "../user/store";
import "./Cart.css";

const CART_KEY = "electronic_cart";

function readCart() {
  try {
    const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

    return Array.isArray(value)
      ? value.map((item) => ({
          ...item,
          quantity: Math.max(1, Number(item.quantity) || 1),
        }))
      : [];
  } catch {
    return [];
  }
}

const toPrice = (price) => {
  const parsed = Number(String(price ?? 0).replace(/[$,\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(readCart);

  // Save Cart to Local Storage
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    window.dispatchEvent(new Event("cartUpdated"));
  }, [cartItems]);

  // Increase / Decrease Quantity
  const changeQty = (id, step) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + step) }
          : item
      )
    );
  };

  // Remove Product
  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // Clear Cart
  const clearCart = () => setCartItems([]);

  const subtotal = cartItems.reduce(
    (total, item) => total + toPrice(item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // បង្កើត order (ត្រូវ login ជាមុន)
    const order = addOrder(cartItems);
    if (!order) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }

    const invoiceData = {
      invoiceNumber: "INV-" + Date.now().toString().slice(-8),
      orderId: order.id,
      date: new Date().toLocaleDateString(),
      items: cartItems,
      total: subtotal,
    };

    localStorage.setItem("last_invoice", JSON.stringify(invoiceData));

    let previous = [];
    try {
      const saved = JSON.parse(localStorage.getItem("electronic_invoices"));
      if (Array.isArray(saved)) previous = saved;
    } catch {
      // ទិន្នន័យចាស់ខូច ចាប់ផ្ដើមថ្មី
    }
    localStorage.setItem(
      "electronic_invoices",
      JSON.stringify([invoiceData, ...previous])
    );

    // សម្អាត cart ភ្លាមៗ
    localStorage.setItem(CART_KEY, "[]");
    window.dispatchEvent(new Event("cartUpdated"));
    setCartItems([]);

    navigate("/invoice", { state: { invoice: invoiceData } });
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* Cart Header */}
        <div className="cart-header">
          <div>
            <h1>Shopping Cart ({totalItems} Items)</h1>
            <p>Review your selected products before checkout.</p>
          </div>

          {cartItems.length > 0 && (
            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
              <i className="fa-solid fa-trash"></i>
            </button>
          )}
        </div>

        <div className="cart-content">
          {/* Cart Products */}
          <div className="cart-products">
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <i className="fa-solid fa-cart-shopping"></i>
                <h2>Your Cart is Empty</h2>
                <p>You haven't added any products yet.</p>
                <Link to="/products" className="shop-btn">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-product-img"
                  />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>${toPrice(item.price).toFixed(2)} each</p>
                    <small>Available Product</small>
                  </div>

                  {/* Quantity */}
                  <div className="quantity-control">
                    <button onClick={() => changeQty(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>

                  {/* Item Price */}
                  <h3 className="item-price">
                    ${(toPrice(item.price) * item.quantity).toFixed(2)}
                  </h3>

                  {/* Delete */}
                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              ))
            )}

            {cartItems.length > 0 && (
              <Link to="/products" className="back-shopping">
                ← More Items from Shop
              </Link>
            )}
          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="order-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Items Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <strong>FREE</strong>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <strong>Included</strong>
              </div>

              <hr />

              <div className="summary-total">
                <strong>Total</strong>
                <h2>${subtotal.toFixed(2)}</h2>
              </div>

              <button className="checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
                <i className="fa-solid fa-arrow-right"></i>
              </button>

              <p className="checkout-note">
                Your details will be selected in the next step.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;