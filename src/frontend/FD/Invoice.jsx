
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Invoice.css";

function Invoice() {
  const location = useLocation();

  // Get invoice from navigation state or localStorage
  let savedInvoice = null;

  try {
    savedInvoice = JSON.parse(
      localStorage.getItem("last_invoice")
    );
  } catch (error) {
    savedInvoice = null;
  }

  const invoice =
    location.state?.invoice || savedInvoice;

  // No invoice found
  if (!invoice) {
    return (
      <div className="invoice-empty">
        <h2>No Invoice Found!</h2>
        <p>Please complete your checkout first.</p>

        <Link to="/products" className="invoice-back">
          Continue Shopping
        </Link>
      </div>
    );
  }

  // Invoice information
  const invoiceNumber =
    invoice.invoiceNumber || "INV-0001";

  const invoiceDate =
    invoice.date || new Date().toLocaleString();

  const items = Array.isArray(invoice.items)
    ? invoice.items
    : [];

  // Calculate subtotal
  const subtotal = items.reduce((total, item) => {
    return (
      total +
      Number(item.price || 0) *
        Number(item.quantity || 1)
    );
  }, 0);

  const grandTotal =
    invoice.total !== undefined
      ? Number(invoice.total)
      : subtotal;

  // Currency format
  const formatPrice = (price) => {
    return `$${Number(price).toFixed(2)}`;
  };

  return (
    <div className="invoice-page">

      <div className="invoice-container">

        {/* INVOICE HEADER */}
        <div className="invoice-header">

          <div className="invoice-logo">
            <h2>
              Electro<span>STORE</span>
            </h2>

            <p>Electronic Shopping Store</p>
          </div>

          <div className="invoice-title">
            <h1>INVOICE</h1>

            <p>
              Invoice No: {invoiceNumber}
            </p>
          </div>

        </div>

        <hr />

        {/* INVOICE INFORMATION */}
        <div className="invoice-details">

          <div>
            <h3>Bill To</h3>

            <p>Electronic Store Customer</p>
          </div>

          <div>
            <h3>Invoice Details</h3>

            <p>
              <strong>Invoice No:</strong>{" "}
              {invoiceNumber}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {invoiceDate}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              Order Received
            </p>
          </div>

        </div>

        {/* PRODUCT TABLE */}
        <div className="invoice-table-wrapper">

          <table className="invoice-table">

            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>

              {items.map((item, index) => {
                const price = Number(item.price || 0);
                const quantity = Number(item.quantity || 1);

                return (
                  <tr key={item.id || index}>

                    <td className="invoice-product">

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <span>{item.name}</span>

                    </td>

                    <td>
                      {formatPrice(price)}
                    </td>

                    <td>
                      {quantity}
                    </td>

                    <td>
                      {formatPrice(price * quantity)}
                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>

        {/* INVOICE SUMMARY */}
        <div className="invoice-summary">

          <div className="summary-row">
            <span>Subtotal</span>

            <strong>
              {formatPrice(subtotal)}
            </strong>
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
            <h2>Grand Total</h2>

            <h2>
              {formatPrice(grandTotal)}
            </h2>
          </div>

        </div>

        {/* THANK YOU */}
        <div className="invoice-footer">

          <h3>Thank You For Your Purchase!</h3>

          <p>
            We appreciate your shopping with ElectroSTORE.
          </p>

          <p>
            Have a great day!
          </p>

        </div>

        {/* BUTTONS */}
        <div className="invoice-buttons no-print">

          <button
            className="print-btn"
            onClick={() => window.print()}
          >
            Print Invoice
          </button>

          <Link
            to="/products"
            className="shopping-btn"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Invoice;
