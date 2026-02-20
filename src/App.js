import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";
import Products from "./pages/ProductDetails";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import ForgotPassword from "./pages/ForgotPassword";
function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <Router>

      {/* Page Wrapper */}
      <div className="d-flex flex-column min-vh-100">

        <Navbar cartItems={cartItems} />

        {/* Page Content */}
        <div className="flex-grow-1">
          <Routes>
             <Route
          path="/"
          element={
            <Home
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />
            <Route path="/" element={<Home />} />

            <Route
              path="/products"
              element={<Products cartItems={cartItems} setCartItems={setCartItems} />}
            />

            <Route
              path="/product/:id"
              element={<ProductDetails cartItems={cartItems} setCartItems={setCartItems} />}
            />

           <Route
  path="/cart"
  element={
    <Cart
      cartItems={cartItems}
      setCartItems={setCartItems}
    />
  }
/>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/checkout" element={<Checkout />} />
            
          </Routes>
        </div>

        {/* Footer Always Bottom */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;
