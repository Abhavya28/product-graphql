"use client";

import { useState } from "react";

const AddProduct = () => {

  const [product, setProduct] = useState({
    title: "",
    price: "",
    category: "",
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(product);
  };


  return (
    <div className="p-8 max-w-md mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        Add Product
      </h1>


      <form 
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          name="title"
          placeholder="Product title"
          value={product.title}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />


        <input
          name="price"
          placeholder="Price"
          type="number"
          value={product.price}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />


        <input
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />


        <button
          type="submit"
          className="bg-black text-white px-5 py-3 rounded"
        >
          Add Product
        </button>

      </form>

    </div>
  );
};

export default AddProduct;