import React from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../component/ProductCard";
import { products } from "../data/ProductsData";
import "./Products.css";

const Products = () => {
  const [searchParams] = useSearchParams();

  // យក category និង search ពី URL
  const selectedCategory = searchParams.get("category") || "";
  const searchText = (searchParams.get("search") || "").trim();
  const keyword = searchText.toLowerCase();

  // Filter តាម category និង search
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      !selectedCategory ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();

    // ស្វែងរកក្នុងឈ្មោះ (name ឬ title) និង category
    const matchSearch = [product.name, product.title, product.category].some(
      (value) => value?.toLowerCase().includes(keyword)
    );

    return matchCategory && (!keyword || matchSearch);
  });

  // ដាក់ products ជាក្រុមតាម category
  const categories = [...new Set(filteredProducts.map((p) => p.category))];

  const groupedProducts = categories.map((category) => ({
    category,
    products: filteredProducts.filter((p) => p.category === category),
  }));

  // ចំណងជើង page
  const pageTitle = searchText
    ? `Search results for "${searchText}"`
    : selectedCategory || "Our Products";

  return (
    <div className="products-container">
      {/* PAGE TITLE */}
      <div className="products-heading">
        <h1>{pageTitle}</h1>
      </div>

      {/* CATEGORY PRODUCTS */}
      {groupedProducts.length > 0 ? (
        groupedProducts.map((group) => (
          <section className="category-products" key={group.category}>
            {/* CATEGORY TITLE */}
            <h2 className="category-title">{group.category}</h2>

            {/* PRODUCTS GRID */}
            <div className="products-grid">
              {group.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="no-products">
          <h2>No Products Found</h2>
          <p>
            {searchText
              ? `There are no  in this category "${searchText}"  in this category`
              : "There are no products in this category."}
          </p>
        </div>
      )}
    </div>
  );
};

export default Products;
