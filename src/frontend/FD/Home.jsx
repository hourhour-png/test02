
import React from "react";
import { Link } from "react-router-dom";

import ProductCard from "../component/ProductCard";
import { products } from "../data/ProductsData";

import "./Home.css";

const Home = () => {

  // Get unique categories
  const categories = [
    ...new Set(
      products.map((product) => product.category)
    ),
  ];

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero">

        <div className="hero-content">

          <img
            src="https://storage.iserp.cloud/ice/integration/banner/banner/1661335565701-Logitech-Gaming-1200pixels-x-400pixels.jpg?transform=1&format=webp&width=1920&qualtity=100"
            alt="Electronic Shop"
          />

          <h1>
            Welcome To <span>Electronic Shop</span>
          </h1>

          <p>
            Discover the best products at amazing prices.
            Quality products for your everyday life.
          </p>

            <Link to="/products" className="sh-btn">
                  Shop Now<span class="material-symbols-outlined">shopping_cart</span>
                </Link>
        </div>

      </section>


      {/* CATEGORY SECTION */}
      <section className="home-category">

        <h2>Categories<span class="material-symbols-outlined">category</span></h2>

        <div className="category-list">

          {categories.map((category) => (

            <Link
              to={`/products?category=${encodeURIComponent(category)}`}
              className="category-item"
              key={category}
            >
              <h3>{category}</h3>
       <span class="material-symbols-outlined">box</span>
            </Link>

          ))}

        </div>

      </section>


      {/* PRODUCTS BY CATEGORY */}
      <section className="home-products">

        {categories.map((category) => {

          const categoryProducts = products.filter(
            (product) => product.category === category
          );

          return (

            <div
              className="category-products"
              key={category}
            >

              {/* CATEGORY TITLE */}
              <div className="category-heading">

                <h2>{category}</h2>

                <Link
                  to={`/products?category=${encodeURIComponent(category)}`}
                >
                  View All
                </Link>

              </div>


              {/* PRODUCTS GRID */}
              <div className="products-grid">

                {categoryProducts.map((product) => (

                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                
                ))}

              </div>

            </div>

          );

        })}

      </section>


      {/* BANNER */}
      <section className="home-banner">

        <h2>Special Offers!</h2>

        <p>
          Find your favorite products at the best prices.
        </p>

        <Link to="/products" className="sh-btn" style={{marginTop:"20px"}}>
          Explore Now
        </Link>

      </section>

    </div>
  );
};

export default Home;
