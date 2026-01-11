// src/App.js
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BlockPage from "./pages/BlockPage";
import TransactionPage from "./pages/TransactionPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen pb-24">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/block/height/:height" element={<BlockPage />} />
          <Route path="/block/hash/:hash" element={<BlockPage />} />
          <Route path="/transaction/:txid" element={<TransactionPage />} />
        </Routes>
      </div>
      <Navbar />
    </BrowserRouter>
  );
}

export default App;
