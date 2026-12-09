
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Contact from './pages/Contact';
import HowItWorks from './pages/howitworks';
import Learn from './pages/Learn';
import './App.css';
import Analysis from './pages/Analysis';

function PlaceholderPage({ title }) {
  return (
    <main className="placeholder-page">
      <h1>{title}</h1>
      <p>This page will be built in a later step.</p>
    </main>
  );
}

function AppLayout() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Pages to build next */}
        <Route
          path="/forgot-password"
          element={<PlaceholderPage title="Reset Your Password" />}
        />

        <Route
          path="/contact"
          element={<Contact/>}
        />

        <Route
          path="/howitworks"
          element={<HowItWorks/>}
        />

        <Route
          path="/learn"
          element={<Learn/>}
        />
        
        <Route
          path="/privacy"
          element={<PlaceholderPage title="Your Privacy Matters" />}
        />

        <Route
          path="/analysis"
          element={<Analysis/>}
        />
        
      </Routes>
      

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
