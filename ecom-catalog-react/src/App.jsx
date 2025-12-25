import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import ProductList from './ProductList';
import ProductDetail from './ProductDetail';
import CartPage from './CartPage';
import Header from './Header';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]);

  // Fetch products
  useEffect(() => {
    fetch('http://localhost:8083/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch categories
  useEffect(() => {
    fetch('http://localhost:8083/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err));
  }, []);

  // Filtered products by category AND search term
  const filteredProducts = products.filter(p =>
    (selectedCategory ? p.category?.name === selectedCategory : true) &&
    (p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Add product to cart
  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  return (
    <Router>
      <Header cart={cart} />  {/* Navbar with cart count */}

      <Routes>
        <Route path="/" element={
          <div className="container">
            <h2 className="mb-4">Product Catalog</h2>

            {/* Search + Category filter in one row */}
            <div className="row mb-4">
              <div className="col-md-6 mb-2">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="form-control"
                />
              </div>
              <div className="col-md-6 mb-2">
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="form-control"
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Product List */}
            <ProductList products={filteredProducts} addToCart={addToCart} />
          </div>
        }/>

        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage cart={cart} />} />
      </Routes>
    </Router>
  );
}

export default App;
