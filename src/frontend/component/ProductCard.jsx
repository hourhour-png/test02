import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const price = Number(String(product.price).replace(/[^0-9.]/g, ""));

  const [liked, setLiked] = useState(() =>
    JSON.parse(localStorage.getItem("electronic_wishlist") || "[]").includes(product.id)
  );
  const [added, setAdded] = useState(false);
  const stars = Math.min(5, Math.max(0, Math.round(product.rating ?? 0)));
  const openProduct = () => navigate(`/product/${product.id}`);

  const toggleWishlist = (e) => {
    e.stopPropagation();
    const list = JSON.parse(localStorage.getItem("electronic_wishlist") || "[]");
    const next = liked
      ? list.filter((id) => id !== product.id)
      : [...list, product.id];
    localStorage.setItem("electronic_wishlist", JSON.stringify(next));
    setLiked(!liked);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const cart = JSON.parse(localStorage.getItem("electronic_cart") || "[]");
    const existing = cart.find((item) => String(item.id) === String(product.id));

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price,
        image: product.image,
        quantity: 1,
      });
    }

    localStorage.setItem("electronic_cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" onClick={openProduct}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <button
          className="wishlist-btn"
          aria-label="Wishlist"
          aria-pressed={liked}
          onClick={toggleWishlist}
        >
          {liked ? "♥" : "♡"}
        </button>
        {product.isNew && <span className="new-arrival">NEW</span>}
      </div>

      <div className="product-info">
        <div className="rating">
          {"★".repeat(stars)}{"☆".repeat(5 - stars)}{" "}
          <span className="rating-count">({product.reviews ?? 0})</span>
        </div>

        <h3 className="product-name">{product.name}</h3>

        <div className="product-tags">
          {(product.tags ?? []).map((tag, index) => (
            <span key={tag} className={index === 0 ? "tag blue" : "tag"}>
              {tag}
            </span>
          ))}
        </div>

        <p className="product-price">${price.toFixed(2)}</p>

        <div className="product-actions">
          <button
            className="product-btn"
            onClick={openProduct}
          >
            View Product
          </button>
          <button className="add-cart-btn" onClick={handleAddToCart}>
            {added ? "✓ Added" : "🛒 Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
