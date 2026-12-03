import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Art from "./pages/Art";
import Contact from "./pages/Contact";
import Portfolio from "./pages/Portfolio";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const Error404 = lazy(() => import("./pages/Error404"));

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/art" element={<Art />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <Suspense fallback={null}>
              <Error404 />
            </Suspense>
          }
        />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;