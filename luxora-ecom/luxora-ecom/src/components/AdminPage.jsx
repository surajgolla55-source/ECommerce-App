import React, { useState, useEffect } from "react";
import {
    getAllProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductImageUrl,
} from "../api/api";

const EMPTY_FORM = {
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    stockQuantity: "",
    productAvailable: true,
};

export default function AdminPage({ showToast }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState("list"); // "list" | "add" | "edit"
    const [form, setForm] = useState(EMPTY_FORM);
    const [editId, setEditId] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const load = async () => {
        setLoading(true);
        try {
            const data = await getAllProducts();
            setProducts(data);
        } catch (e) {
            showToast("Failed to load products", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load();
    }, []);

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const openAdd = () => {
        setForm(EMPTY_FORM);
        setEditId(null);
        setImageFile(null);
        setImagePreview(null);
        setTab("add");
    };

    const openEdit = (product) => {
        setEditId(product.id);
        setForm({
            name: product.name || "",
            description: product.description || "",
            brand: product.brand || "",
            price: product.price || "",
            category: product.category || "",
            stockQuantity: product.stockQuantity || "",
            productAvailable: product.productAvailable ?? true,
        });
        setImageFile(null); // no new file selected yet
        setImagePreview(getProductImageUrl(product.id)); // show existing image
        setTab("edit");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Image required only when adding a new product
        if (tab === "add" && !imageFile) {
            showToast("Please select a product image", "error");
            return;
        }

        setSubmitting(true);
        try {
            const productData = {
                ...form,
                price: parseFloat(form.price),
                stockQuantity: parseInt(form.stockQuantity, 10),
            };

            if (tab === "add") {
                await addProduct(productData, imageFile);
                showToast("Product added successfully!");
            } else {
                // imageFile may be null here — backend handles it gracefully
                await updateProduct(editId, productData, imageFile);
                showToast("Product updated successfully!");
            }

            await load();
            setTab("list");
        } catch (e) {
            showToast(e.message, "error");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
        try {
            await deleteProduct(id);
            showToast(`"${name}" deleted`);
            await load();
        } catch (e) {
            showToast(e.message, "error");
        }
    };

    return (
        <div className="page">
            <h2 className="page-title">
                Admin <span>Panel</span>
            </h2>
            <p className="page-sub">Manage your product catalog</p>
            <div className="section-divider" />

            <div className="admin-tabs">
                <button
                    className={`admin-tab${tab === "list" ? " active" : ""}`}
                    onClick={() => setTab("list")}
                >
                    All Products
                </button>
                <button
                    className={`admin-tab${tab === "add" ? " active" : ""}`}
                    onClick={openAdd}
                >
                    + Add Product
                </button>
            </div>

            {/* ── PRODUCT LIST ───────────────────────────────────────── */}
            {tab === "list" && (
                <>
                    {loading && <div className="loading">Loading…</div>}
                    {!loading && products.length === 0 && (
                        <div className="empty-state">
                            <h3>No products yet</h3>
                            <p>Click "+ Add Product" to get started.</p>
                        </div>
                    )}
                    {!loading && products.length > 0 && (
                        <div style={{ overflowX: "auto" }}>
                            <table className="admin-product-table">
                                <thead>
                                    <tr>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Brand</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((p) => (
                                        <tr key={p.id}>
                                            <td>
                                                <img
                                                    className="tbl-img"
                                                    src={getProductImageUrl(p.id)}
                                                    alt={p.name}
                                                    onError={(e) => {
                                                        e.target.style.background = "#1c1c1f";
                                                        e.target.style.display = "block";
                                                    }}
                                                />
                                            </td>
                                            <td>{p.name}</td>
                                            <td style={{ color: "var(--muted)" }}>{p.brand}</td>
                                            <td style={{ color: "var(--muted)" }}>{p.category}</td>
                                            <td className="tbl-price">
                                                ₹{Number(p.price).toLocaleString()}
                                            </td>
                                            <td>{p.stockQuantity}</td>
                                            <td>
                                                <span
                                                    style={{
                                                        fontSize: "0.68rem",
                                                        textTransform: "uppercase",
                                                        letterSpacing: "0.1em",
                                                        color: p.productAvailable
                                                            ? "var(--green)"
                                                            : "var(--red)",
                                                    }}
                                                >
                                                    {p.productAvailable ? "Active" : "Inactive"}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="tbl-actions">
                                                    <button
                                                        className="edit-btn"
                                                        onClick={() => openEdit(p)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="del-btn"
                                                        onClick={() => handleDelete(p.id, p.name)}
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}

            {/* ── PRODUCT FORM ───────────────────────────────────────── */}
            {(tab === "add" || tab === "edit") && (
                <form className="product-form" onSubmit={handleSubmit}>
                    <div
                        className="form-section-title"
                        style={{ marginBottom: "1.5rem" }}
                    >
                        {tab === "add" ? "New Product" : "Edit Product"}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Product Name</label>
                            <input
                                className="form-input"
                                name="name"
                                value={form.name}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g. Luxury Watch"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Brand</label>
                            <input
                                className="form-input"
                                name="brand"
                                value={form.brand}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g. Rolex"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-input"
                            name="description"
                            value={form.description}
                            onChange={handleFormChange}
                            rows={3}
                            placeholder="Product description…"
                            style={{ resize: "vertical" }}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Price (₹)</label>
                            <input
                                className="form-input"
                                name="price"
                                type="number"
                                step="0.01"
                                min="0"
                                value={form.price}
                                onChange={handleFormChange}
                                required
                                placeholder="0.00"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Category</label>
                            <input
                                className="form-input"
                                name="category"
                                value={form.category}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g. Electronics"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label className="form-label">Stock Quantity</label>
                            <input
                                className="form-input"
                                name="stockQuantity"
                                type="number"
                                min="0"
                                value={form.stockQuantity}
                                onChange={handleFormChange}
                                required
                                placeholder="0"
                            />
                        </div>
                        <div
                            className="form-group"
                            style={{ display: "flex", alignItems: "flex-end", paddingBottom: "0.1rem" }}
                        >
                            <label className="checkbox-label">
                                <input
                                    type="checkbox"
                                    name="productAvailable"
                                    checked={form.productAvailable}
                                    onChange={handleFormChange}
                                />
                                Product Available
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            Product Image{tab === "edit" && " (leave blank to keep existing)"}
                        </label>
                        <div className="file-input-wrap">
                            <label className="file-label">
                                <span>📎</span>
                                {imageFile
                                    ? imageFile.name
                                    : tab === "edit"
                                        ? "Click to change image (optional)"
                                        : "Select image file *"}
                                <input
                                    type="file"
                                    className="file-input"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </label>
                            {imagePreview && (
                                <img
                                    src={imagePreview}
                                    alt="preview"
                                    className="preview-img"
                                    onError={(e) => (e.target.style.display = "none")}
                                />
                            )}
                        </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Saving…"
                                : tab === "add"
                                    ? "Add Product"
                                    : "Save Changes"}
                        </button>
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => setTab("list")}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}