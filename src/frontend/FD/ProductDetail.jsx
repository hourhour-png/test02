import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { products } from "../data/ProductsData";
import "./ProductDetail.css";

const ProductDetail = () => {

    // យក ID របស់ផលិតផលពី URL
    const { id } = useParams();

    const navigate = useNavigate();

    // ស្វែងរកផលិតផល
    const product = products.find(
        (item) => String(item.id) === String(id)
    );

    // ចំនួនដែលចង់ទិញ
    const [quantity, setQuantity] = useState(1);

    // ពិនិត្យថាមានផលិតផលឬអត់
    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product Not Found</h2>
                <p>Sorry, this product does not exist.</p>
                <button onClick={() => navigate("/products")}>
                    Back to Products
                </button>
            </div>
        );
    }

    // បន្ថែមចំនួន
    const increaseQuantity = () => {
        setQuantity((prev) => prev + 1);
    };

    // បន្ថយចំនួន (មិនឱ្យតិចជាង 1)
    const decreaseQuantity = () => {
        setQuantity((prev) => Math.max(1, prev - 1));
    };

    // បន្ថែមចូលកន្ត្រកទំនិញ
    const handleAddToCart = () => {
        const cart = JSON.parse(
            localStorage.getItem("electronic_cart") || "[]"
        );

        const existingProduct = cart.find(
            (item) => String(item.id) === String(product.id)
        );

        if (existingProduct) {
            // បើមានក្នុង cart ហើយ គ្រាន់តែបូកចំនួនបន្ថែម
            existingProduct.quantity += quantity;
        } else {
            // បើមិនទាន់មាន បន្ថែមផលិតផលថ្មី
            cart.push({
                ...product,
                // បំប្លែងតម្លៃដូចជា "$1,299" ទៅជាលេខ 1299
                price: Number(String(product.price).replace(/[^0-9.]/g, "")),
                quantity: quantity
            });
        }

        localStorage.setItem("electronic_cart", JSON.stringify(cart));

        // ប្រាប់ Navbar ឱ្យ update ចំនួនក្នុង cart
        window.dispatchEvent(new Event("cartUpdated"));

        alert("បានបន្ថែមផលិតផលចូលកន្ត្រកដោយជោគជ័យ!");
    };

    return (
        <div className="product-detail-container">

            {/* ប៊ូតុងត្រឡប់ក្រោយ */}
            <button className="back-button" onClick={() => navigate(-1)}>
                ← Back
            </button>

            {/* ព័ត៌មានលម្អិតផលិតផល */}
            <div className="product-detail">

                {/* រូបភាពផលិតផល */}
                <div className="detail-image">
                    <img src={product.image} alt={product.name} />
                    <span className="detail-badge">NEW ARRIVAL</span>
                </div>

                {/* ព័ត៌មានផលិតផល */}
                <div className="detail-info">

                    <span className="detail-category">
                        {product.category}
                    </span>

                    <h1>{product.name}</h1>

                    <h2 className="detail-price">{product.price}</h2>

                    <div className="detail-line"></div>

                    <h3>Product Description</h3>

                    <p className="detail-description">
                        {product.description ||
                            "Discover this amazing product. High quality, modern design and excellent performance."}
                    </p>

                    {/* ចំនួន */}
                    <div className="quantity-section">
                        <span>Quantity:</span>

                        <div className="quantity-control">
                            <button onClick={decreaseQuantity}>-</button>
                            <span>{quantity}</span>
                            <button onClick={increaseQuantity}>+</button>
                        </div>
                    </div>

                    {/* ប៊ូតុងផ្សេងៗ */}
                    <div className="detail-buttons">
                        <button
                            className="add-cart-btn"
                            onClick={handleAddToCart}
                        >
                            Add To Cart
                        </button>

                        <button
                            className="continue-btn"
                            onClick={() => navigate("/products")}
                        >
                            Continue Shopping
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetail;