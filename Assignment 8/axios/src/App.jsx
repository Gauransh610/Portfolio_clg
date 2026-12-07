import React, { useState } from "react";
import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [loading, setLoading] = useState("");

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const fetchProducts = async () => {
    setLoading("fetch");
    setMessage("");
    try {
      const response = await axios.get(API_URL);
      setProducts(response.data);
      showMessage("Products fetched successfully!");
    } catch (error) {
      showMessage("Unable to fetch products. Please try again.", "error");
    } finally {
      setLoading("");
    }
  };

  const addProduct = async () => {
    setLoading("add");
    setMessage("");
    try {
      const newProduct = {
        title: "Wireless Headphones",
        body: "Bluetooth headphones with noise cancellation"
      };
      const response = await axios.post(API_URL, newProduct);
      setProducts((currentProducts) => [...currentProducts, response.data]);
      showMessage("Product added successfully!");
    } catch (error) {
      showMessage("Unable to add product. Please try again.", "error");
    } finally {
      setLoading("");
    }
  };

  const updateProduct = async () => {
    setLoading("update");
    setMessage("");
    try {
      const updatedDetails = {
        title: "Updated Laptop",
        body: "Laptop with 16GB RAM and 512GB SSD"
      };
      const response = await axios.put(`${API_URL}/1`, {
        id: 1,
        ...updatedDetails
      });

      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === 1 ? { ...product, ...response.data } : product
        )
      );
      showMessage("Product with ID 1 updated successfully!");
    } catch (error) {
      showMessage("Unable to update product. Please try again.", "error");
    } finally {
      setLoading("");
    }
  };

  const deleteProduct = async () => {
    setLoading("delete");
    setMessage("");
    try {
      await axios.delete(`${API_URL}/1`);
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== 1)
      );
      showMessage("Product with ID 1 deleted successfully!");
    } catch (error) {
      showMessage("Unable to delete product. Please try again.", "error");
    } finally {
      setLoading("");
    }
  };

  const isBusy = Boolean(loading);

  return (
    <main className="page">
      <section className="panel">
        <header>
          <h1>Product Management System</h1>
          <p className="subtitle">SAMPLE UI DESIGN</p>
        </header>

        <div className="actions">
          <button className="btn fetch" onClick={fetchProducts} disabled={isBusy}>
            {loading === "fetch" ? "Fetching..." : "Fetch Products"}
          </button>
          <button className="btn add" onClick={addProduct} disabled={isBusy}>
            {loading === "add" ? "Adding..." : "Add Product"}
          </button>
          <button className="btn update" onClick={updateProduct} disabled={isBusy}>
            {loading === "update" ? "Updating..." : "Update Product"}
          </button>
          <button className="btn delete" onClick={deleteProduct} disabled={isBusy}>
            {loading === "delete" ? "Deleting..." : "Delete Product"}
          </button>
        </div>

        {message && (
          <p className={`message ${messageType}`} role="status">
            {message}
          </p>
        )}

        <h2>Product List</h2>

        {products.length === 0 ? (
          <p className="empty">No products to display. Click “Fetch Products” to load products.</p>
        ) : (
          <div className="product-list">
            {products.map((product) => (
              <article className="product" key={product.id}>
                <p>ID: {product.id}</p>
                <p><strong>Product Name:</strong> {product.title}</p>
                <p><strong>Description:</strong> {product.body}</p>
              </article>
            ))}
          </div>
        )}

        <p className="note">
          Note: JSONPlaceholder is a demo API. POST, PUT and DELETE return simulated
          responses; changes are shown in this app's state and are not permanently saved
          on the server.
        </p>
      </section>
    </main>
  );
}