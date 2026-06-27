import React from "react";

export default function Navbar({ page, setPage, cartCount, onCartOpen }) {
    const links = [
        { id: "home", label: "Shop" },
        { id: "orders", label: "Orders" },
        { id: "admin", label: "Admin" },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-brand" onClick={() => setPage("home")}>
                Lux<span>ora</span>
            </div>
            <div className="navbar-links">
                {links.map((l) => (
                    <button
                        key={l.id}
                        className={`nav-link${page === l.id ? " active" : ""}`}
                        onClick={() => setPage(l.id)}
                    >
                        {l.label}
                    </button>
                ))}
            </div>
            <div className="navbar-right">
                <button className="cart-btn" onClick={onCartOpen}>
                    <span>🛒</span> Cart
                    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                </button>
            </div>
        </nav>
    );
}