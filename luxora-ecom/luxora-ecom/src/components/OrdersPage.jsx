import React, { useState, useEffect } from "react";
import { getAllOrders } from "../api/api";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        getAllOrders()
            .then(setOrders)
            .catch((e) => setError(e.message))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="page">
            <h2 className="page-title">Order <span>History</span></h2>
            <p className="page-sub">All orders placed through the store</p>
            <div className="section-divider" />

            {loading && <div className="loading">Loading orders…</div>}
            {error && <div className="error-msg">⚠ {error}</div>}

            {!loading && !error && orders.length === 0 && (
                <div className="empty-state">
                    <h3>No orders yet</h3>
                    <p>Place your first order from the shop.</p>
                </div>
            )}

            {!loading && !error && orders.length > 0 && (
                <div className="orders-list">
                    {orders.map((order) => (
                        <div className="order-card" key={order.orderId}>
                            <div className="order-card-header">
                                <div>
                                    <div className="order-id">{order.orderId}</div>
                                    <div className="order-meta">
                                        {order.customerName} · {order.email}
                                    </div>
                                    <div className="order-meta">
                                        {order.orderDate}
                                    </div>
                                </div>
                                <span className="order-status">{order.status}</span>
                            </div>
                            <div className="order-items-list">
                                {order.items?.map((item, i) => (
                                    <div className="order-item-row" key={i}>
                                        <span className="order-item-name">
                                            {item.productName} × {item.quantity}
                                        </span>
                                        <span className="order-item-price">
                                            ₹{Number(item.totalPrice).toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                                <div className="order-item-row" style={{ marginTop: "0.5rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.5rem" }}>
                                    <span style={{ color: "var(--muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>Total</span>
                                    <span className="order-item-price" style={{ fontSize: "1.1rem" }}>
                                        ₹{order.items
                                            ?.reduce((s, i) => s + Number(i.totalPrice), 0)
                                            .toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}