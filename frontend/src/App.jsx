import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Card from '../components/card';
import Footer from '../components/Footer';

import Dashboard from './pages/Dashboard';
import About from './pages/About';
import Login from './pages/Login';

import './App.css';

function Home() {
  return (
    <>
      <Hero />
      <main className="home">
        <h2>Our Features</h2>
        <div className="card-container">
          <Card />
          <Card />
        </div>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;