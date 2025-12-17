import React, { useEffect, useState } from "react";
import API from "../services/api";

function Products({ token }) {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch all products
  const fetchProducts = async () => {
    const res = await API.get("/products");
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update product
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      if (editingId) {
        // UPDATE
        await API.put(`/products/${editingId}`, form, config);
        alert("Product updated!");
      } else {
        // CREATE
        await API.post("/products", form, config);
        alert("Product added!");
      }

      setForm({ name: "", price: "", description: "", category: "" });
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Error: " + err.response.data.message);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      await API.delete(`/products/${id}`, config);
      alert("Deleted!");
      fetchProducts();
    } catch (err) {
      alert("Error deleting product");
    }
  };

  // Load product into form for editing
  const handleEdit = (p) => {
    setForm({
      name: p.name,
      price: p.price,
      description: p.description,
      category: p.category,
    });
    setEditingId(p._id);
  };

  return (
    <div>
      <h2>Admin — Products Management</h2>

      {/* Product Form */}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          required
        /><br />

        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        /><br />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        /><br />

        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
          required
        /><br />

        <button type="submit">
          {editingId ? "Update Product" : "Add Product"}
        </button>
      </form>

      <hr />

      {/* List of Products */}
      <ul>
        {products.map((p) => (
          <li key={p._id}>
            {p.name} – ${p.price}  
            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
