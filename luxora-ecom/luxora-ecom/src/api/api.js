const BASE_URL = "http://localhost:8080/api";

// ─── PRODUCTS ────────────────────────────────────────────────────────────────

export const getAllProducts = async () => {
    const res = await fetch(`${BASE_URL}/products`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return res.json();
};

export const getProductById = async (id) => {
    const res = await fetch(`${BASE_URL}/product/${id}`);
    if (!res.ok) throw new Error("Product not found");
    return res.json();
};

// Returns a URL string — used directly in <img src={...} />
export const getProductImageUrl = (productId) =>
    `${BASE_URL}/product/${productId}/image`;

export const searchProducts = async (keyword) => {
    const res = await fetch(`${BASE_URL}/products/search?keyword=${encodeURIComponent(keyword)}`);
    if (!res.ok) throw new Error("Search failed");
    return res.json();
};

export const addProduct = async (product, imageFile) => {
    const formData = new FormData();
    formData.append(
        "product",
        new Blob([JSON.stringify(product)], { type: "application/json" })
    );
    formData.append("imageFile", imageFile);

    const res = await fetch(`${BASE_URL}/product`, {
        method: "POST",
        body: formData,
    });
    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to add product");
    }
    return res.json();
};

// FIX: imageFile is now optional.
// If no new image is chosen during edit, we skip appending imageFile
// and the backend keeps the existing image unchanged.
export const updateProduct = async (id, product, imageFile) => {
    const formData = new FormData();
    formData.append(
        "product",
        new Blob([JSON.stringify(product)], { type: "application/json" })
    );
    if (imageFile && imageFile.size > 0) {
        formData.append("imageFile", imageFile);
    }

    const res = await fetch(`${BASE_URL}/product/${id}`, {
        method: "PUT",
        body: formData,
    });
    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to update product");
    }
    return res.text();
};

export const deleteProduct = async (id) => {
    const res = await fetch(`${BASE_URL}/product/${id}`, { method: "DELETE" });
    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to delete product");
    }
    return res.text();
};

// ─── ORDERS ──────────────────────────────────────────────────────────────────

export const placeOrder = async (orderRequest) => {
    const res = await fetch(`${BASE_URL}/orders/place`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderRequest),
    });
    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to place order");
    }
    return res.json();
};

export const getAllOrders = async () => {
    const res = await fetch(`${BASE_URL}/orders`);
    if (!res.ok) throw new Error("Failed to fetch orders");
    return res.json();
};