import React, { useState } from "react";
import { placeOrder } from "../api/api";

export default function CheckoutPage({ cart, onOrderPlaced }) {
    const [form, setForm] = useState({ customerName: "", email: "" });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    const total = cart.reduce((sum, i) => sum + Number(i.product.price) * i.qty, 0);

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.customerName.trim() || !form.email.trim()) return;
        setLoading(true);
        setError(null);
        try {
            const orderRequest = {
                customerName: form.customerName,
                email: form.email,
                items: cart.map((i) => ({ productId: i.product.id, quantity: i.qty })),
            };
            const response = await placeOrder(orderRequest);
            setSuccess(response);
            onOrderPlaced(); // clears cart
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="page">
                <div className="success-banner" style={{ maxWidth: 580, margin: "2rem auto" }}>
                    <span className="success-icon">✓</span>
                    <div className="success-msg">
                        <strong>Order placed successfully!</strong>
                        Order ID: <b>{success.orderId}</b> — a confirmation will be sent to {success.email}.
                    </div>
                </div>
                <div style={{ textAlign: "center" }}>
                    <button className="btn-primary" onClick={() => window.location.reload()}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <h2 className="page-title">Check<span>out</span></h2>
            <div className="section-divider" />

            <form onSubmit={handleSubmit}>
                <div className="checkout-grid">
                    {/* Left: Customer Details */}
                    <div>
                        <div className="form-section-title">Customer Information</div>
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input
                                className="form-input"
                                name="customerName"
                                value={form.customerName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                className="form-input"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                required
                            />
                        </div>

                        {error && <p className="error-msg">{error}</p>}
                    </div>

                    {/* Right: Order Summary */}
                    <div>
                        <div className="order-summary-card">
                            <div className="form-section-title">Order Summary</div>
                            {cart.map((item) => (
                                <div className="summary-item" key={item.product.id}>
                                    <span>
                                        {item.product.name} × {item.qty}
                                    </span>
                                    <span>₹{(Number(item.product.price) * item.qty).toLocaleString()}</span>
                                </div>
                            ))}
                            <div className="summary-total">
                                <span className="summary-total-label">Total</span>
                                <span className="summary-total-val">₹{total.toLocaleString()}</span>
                            </div>
                            <button
                                type="submit"
                                className="place-order-btn"
                                disabled={loading || cart.length === 0}
                            >
                                {loading ? "Placing Order…" : "Place Order"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}