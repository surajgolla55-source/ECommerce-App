import React from "react";
import { getProductImageUrl } from "../api/api";

export function ProductCard({ product, onAddToCart, onView }) {
    const inStock = product.productAvailable && product.stockQuantity > 0;

    return (
        <div className="product-card" onClick={() => onView(product)}>
            <div className="product-img-wrap">
                <img
                    className="product-img"
                    src={getProductImageUrl(product.id)}
                    alt={product.name}
                    onError={(e) => {
                        e.target.style.display = "none";
                    }}
                />
                <span className={`product-badge${!inStock ? " out" : ""}`}>
                    {inStock ? product.category : "Out of Stock"}
                </span>
            </div>
            <div className="product-body">
                <div className="product-category">{product.brand}</div>
                <div className="product-name">{product.name}</div>
                <div className="product-footer">
                    <div className="product-price">₹{Number(product.price).toLocaleString()}</div>
                    <button
                        className="add-to-cart-btn"
                        disabled={!inStock}
                        onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(product);
                        }}
                    >
                        {inStock ? "Add" : "Sold Out"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export function ProductModal({ product, onClose, onAddToCart }) {
    if (!product) return null;
    const inStock = product.productAvailable && product.stockQuantity > 0;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-img-col">
                    <img
                        className="modal-img"
                        src={getProductImageUrl(product.id)}
                        alt={product.name}
                        onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=No+Image"; }}
                    />
                    <button className="modal-close" onClick={onClose}>✕</button>
                </div>
                <div className="modal-info-col">
                    <div className="modal-category">{product.category}</div>
                    <div className="modal-name">{product.name}</div>
                    <div className="modal-brand">by {product.brand}</div>
                    <p className="modal-desc">{product.description}</p>
                    <div className="modal-price">₹{Number(product.price).toLocaleString()}</div>
                    <div className={`modal-stock${product.stockQuantity < 5 ? " low" : ""}`}>
                        {inStock
                            ? `${product.stockQuantity} in stock`
                            : "Currently unavailable"}
                    </div>
                    <button
                        className="add-to-cart-btn"
                        style={{ width: "100%", padding: "0.75rem" }}
                        disabled={!inStock}
                        onClick={() => { onAddToCart(product); onClose(); }}
                    >
                        {inStock ? "Add to Cart" : "Out of Stock"}
                    </button>
                </div>
            </div>
        </div>
    );
}