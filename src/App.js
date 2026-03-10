import React, { useState } from "react";

function App() {

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
];

const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");

const filteredProducts = products.filter((product) => {

const matchSearch =
product.name.toLowerCase().includes(search.toLowerCase());

const matchCategory =
category === "All" || product.category === category;

return matchSearch && matchCategory;

});

return (
<div style={{padding:"40px"}}>

<h1>Product Search</h1>

<input
type="text"
placeholder="Search product..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<br/><br/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>All</option>
<option>Electronics</option>
<option>Clothing</option>
<option>Home</option>

</select>

<h2>Products</h2>

{filteredProducts.length === 0 ? (

<p>No products found</p>

) : (

filteredProducts.map((product)=>(
<div key={product.id}>

<p>
{product.name} - {product.category} - ₹{product.price}
</p>

</div>
))

)}

</div>
);
}

export default App;