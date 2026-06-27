import React from "react";
import { getProductImageUrl } from "../api/api";

export default function CartSidebar({ cart, onClose, onUpdateQty, onRemove, onCheckout }) {
    const total = cart.reduce((sum, item) => sum + Number(item.product.price) * item.qty, 0);

    return (
        <>
            <div className="cart-overlay" onClick={onClose} />
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2 className="cart-title">Your Cart</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <p className="cart-empty">Your cart is empty.<br />Add some products to get started.</p>
                    ) : (
                        cart.map((item) => (
                            <div className="cart-item" key={item.product.id}>
                                <img
                                    className="cart-item-img"
                                    src={getProductImageUrl(item.product.id)}
                                    alt={item.product.name}
                                    onError={(e) => { e.target.style.background = "#1c1c1f"; e.target.style.display = "block"; }}
                                />
                                <div className="cart-item-info">
                                    <div className="cart-item-name">{item.product.name}</div>
                                    <div className="cart-item-price">
                                        ₹{(Number(item.product.price) * item.qty).toLocaleString()}
                                    </div>
                                    <div className="qty-controls">
                                        <button
                                            className="qty-btn"
                                            onClick={() => onUpdateQty(item.product.id, item.qty - 1)}
                                        >−</button>
                                        <span className="qty-val">{item.qty}</span>
                                        <button
                                            className="qty-btn"
                                            onClick={() => onUpdateQty(item.product.id, item.qty + 1)}
                                            disabled={item.qty >= item.product.stockQuantity}
                                        >+</button>
                                        <button
                                            className="remove-btn"
                                            onClick={() => onRemove(item.product.id)}
                                        >Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total-row">
                        <span className="cart-total-label">Total</span>
                        <span className="cart-total-val">₹{total.toLocaleString()}</span>
                    </div>
                    <button
                        className="checkout-btn"
                        disabled={cart.length === 0}
                        onClick={() => { onClose(); onCheckout(); }}
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </>
    );
}