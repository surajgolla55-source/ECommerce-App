import React, { useState, useEffect, useCallback } from "react";
import { getAllProducts, searchProducts } from "../api/api";
import { ProductCard, ProductModal } from "./ProductCard";

export default function ProductsPage({ onAddToCart }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [keyword, setKeyword] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);

    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = keyword.trim()
                ? await searchProducts(keyword)
                : await getAllProducts();
            setProducts(data);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, [keyword]);

    useEffect(() => {
        const t = setTimeout(loadProducts, 350);
        return () => clearTimeout(t);
    }, [loadProducts]);

    return (
        <>
            {/* Hero */}
            <div className="hero">
                <div className="hero-label">Premium Collection</div>
                <h1 className="hero-title">
                    Crafted for the <em>discerning</em>
                </h1>
                <p className="hero-sub">
                    Explore our curated selection of premium products, handpicked for quality and elegance.
                </p>
                <div className="search-wrap">
                    <input
                        className="search-input"
                        type="text"
                        placeholder="Search by name, brand, category..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                    <span className="search-icon">⌕</span>
                </div>
            </div>

            <div className="page">
                {keyword && (
                    <p className="page-sub" style={{ marginBottom: "1.5rem" }}>
                        {loading ? "Searching..." : `${products.length} result${products.length !== 1 ? "s" : ""} for "${keyword}"`}
                    </p>
                )}

                {loading && <div className="loading">Loading collection…</div>}
                {error && <div className="error-msg">⚠ {error}</div>}

                {!loading && !error && products.length === 0 && (
                    <div className="empty-state">
                        <h3>No products found</h3>
                        <p>{keyword ? "Try a different search term." : "No products available yet."}</p>
                    </div>
                )}

                {!loading && !error && products.length > 0 && (
                    <div className="products-grid">
                        {products.map((p) => (
                            <ProductCard
                                key={p.id}
                                product={p}
                                onAddToCart={onAddToCart}
                                onView={setSelectedProduct}
                            />
                        ))}
                    </div>
                )}
            </div>

            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={onAddToCart}
                />
            )}
        </>
    );
}