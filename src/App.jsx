import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './common/Navbar';
import Footer from './common/Footer';
import Indexndex from './pages/Indexndex'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Login from './pages/Login'
import Loginpage1 from './pages/login/Loginpage1';

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <main className="mt-16"></main>
          <Routes>
            <Route path="/" element={<Indexndex />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/loginpage1" element={<Loginpage1 />} />

          </Routes>
          <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
