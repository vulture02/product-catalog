import { useEffect, useState } from "react";
import "./App.css";
import ProductList from "./ProductList"; 
import CategoryFilter from "./CategoryFilter"; 
function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [loading, setLoading] = useState(true);

  // Effect 1: Fetch categories only once on page load
  useEffect(() => {
    fetch("http://localhost:8080/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((error) => console.error("Error fetching categories:", error));
  }, []);

  // Effect 2: Fetch products whenever the selectedCategory changes
  useEffect(() => {
    setLoading(true);

    // Choose the correct API endpoint
    let url = "http://localhost:8080/api/products";
    if (selectedCategory) {
      url = `http://localhost:8080/api/products/category/${selectedCategory}`;
    }

    console.log("Fetching from:", url);

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, [selectedCategory]); // <-- This now depends on selectedCategory



  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSortChange = (event) => {
    setSortOrder(event.target.value);
  };

  // Fixed typo: 'handel' to 'handle'
  const handleCategorySelect = (categoryId) => {
    // We get a string from the dropdown. Convert to number or null.
    setSelectedCategory(categoryId ? Number(categoryId) : null);
  };
  // We only need to filter by search and then sort.
  const processedProducts = products
    .filter((product) => {
      // 1. Search Filter
      const term = searchTerm.toLowerCase();
      return (
        product.name?.toLowerCase().includes(term) ||
        product.description?.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      // 2. Sort Logic
      if (sortOrder === "asc") {
        return (a.price || 0) - (b.price || 0);
      } else {
        return (b.price || 0) - (a.price || 0);
      }
    });

  return (
    <div className="container">
      <h1 className="my-4">Product Catalog</h1>
      <div className="row align-items-center mb-4">
        <div className="col-md-3 col-sm-12 mb-2">
          {/* Pass the corrected function name */}
          <CategoryFilter categories={categories} onSelect={handleCategorySelect} />
        </div>
        <div className="col-md-5 col-sm-12 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>
        <div className="col-md-4 col-sm-12 mb-2">
          <select
            className="form-control"
            value={sortOrder}
            onChange={handleSortChange}
          >
            <option value="asc">Sort by Price: Low to High</option>
            <option value="desc">Sort by Price: High to Low</option>
          </select>
        </div>
      </div>
      <div>
        {loading ? (
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : processedProducts.length ? (
          <ProductList products={processedProducts} />
        ) : (
          <div className="text-center">
            <p className="text-muted">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;