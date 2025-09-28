import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import StockAnalysis from "./pages/StockAnalysis";
import PortfolioAnalysis from "./pages/PortfolioAnalysis";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/stock-analysis" element={<StockAnalysis />} />
        <Route path="/portfolio-analysis" element={<PortfolioAnalysis />} />
      </Routes>
    </Router>
  );
}

export default App;
