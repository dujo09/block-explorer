import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Navbar() {
  const [height, setHeight] = useState("");
  const [hash, setHash] = useState("");
  const [txid, setTxid] = useState("");
  const navigate = useNavigate();

  const onHeightSubmit = (e) => {
    e.preventDefault();
    const h = parseInt(height);
    if (isNaN(h) || h < 0) {
      alert("Molimo unesite valjanu visinu bloka.");
    } else {
      navigate(`/block/height/${h}`);
    }
  };

  const onHashSubmit = (e) => {
    e.preventDefault();
    if (!hash.trim()) {
      alert("Molimo unesite ha\u0161 bloka.");
    } else {
      navigate(`/block/hash/${hash.trim()}`);
    }
  };

  const onTxidSubmit = (e) => {
    e.preventDefault();
    if (!txid.trim()) {
      alert("Molimo unesite ID transakcije.");
    } else {
      navigate(`/transaction/${txid.trim()}`);
    }
  };

  return (
    <nav className="fixed bottom-0 w-full bg-gray-200 p-4 flex space-x-4 items-center justify-center">
      <Link to="/" className="px-2 py-1 bg-blue-300 rounded">
        Početna
      </Link>
      <form onSubmit={onHeightSubmit} className="flex space-x-1">
        <input
          type="number"
          placeholder="Visina bloka"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="px-2 py-1 border rounded"
        />
        <button type="submit" className="px-2 py-1 bg-gray-300 rounded">
          Pretraži
        </button>
      </form>
      <form onSubmit={onHashSubmit} className="flex space-x-1">
        <input
          type="text"
          placeholder="Hash bloka"
          value={hash}
          onChange={(e) => setHash(e.target.value)}
          className="px-2 py-1 border rounded"
        />
        <button type="submit" className="px-2 py-1 bg-gray-300 rounded">
          Pretraži
        </button>
      </form>
      <form onSubmit={onTxidSubmit} className="flex space-x-1">
        <input
          type="text"
          placeholder="ID transakcije"
          value={txid}
          onChange={(e) => setTxid(e.target.value)}
          className="px-2 py-1 border rounded"
        />
        <button type="submit" className="px-2 py-1 bg-gray-300 rounded">
          Pretraži
        </button>
      </form>
    </nav>
  );
}

export default Navbar;
