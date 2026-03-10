import React, { useState } from "react";
import "./App.css";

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

const filteredProducts = products.filter((product)=>{

const matchSearch =
product.name.toLowerCase().includes(search.toLowerCase());

const matchCategory =
category === "All" || product.category === category;

return matchSearch && matchCategory;

});

return (

<div className="container">

<h1 className="title">Product Search</h1>

<div className="controls">

<input
className="searchBox"
type="text"
placeholder="Search product..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>

<select
className="dropdown"
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option value="All">All</option>
<option value="Electronics">Electronics</option>
<option value="Clothing">Clothing</option>
<option value="Home">Home</option>

</select>

</div>

<div className="products">

{filteredProducts.length === 0 ? (

<p className="noProduct">No products found</p>

) : (

filteredProducts.map((product)=>(

<div className="card" key={product.id}>

<div>
<h3>{product.name}</h3>
<p>{product.category}</p>
</div>

<div className="price">
₹{product.price}
</div>

</div>

))

)}

</div>

</div>

);
}

export default App;