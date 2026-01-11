import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Sidebar() {
  const [blockInput, setBlockInput] = useState("");
  const [transactionInput, setTransactionInput] = useState("");
  const navigate = useNavigate();

  const handleSearchBlock = async (e) => {
    e.preventDefault();
    const input = blockInput.trim();
    if (!input) return;

    navigate(`/block/${input}`);
    setBlockInput("");
  };

  const handleSearchTransaction = async (e) => {
    e.preventDefault();
    const input = transactionInput.trim();
    if (!input) return;

    navigate(`/tx/${input}`);
    setTransactionInput("");
  };

  return (
    <aside className="flex flex-col w-72 min-h-screen p-4 gap-6 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
      <div className="mx-auto flex items-center gap-3">
        <div className="px-5 h-10 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
          Bitcoin Explorer
        </div>
      </div>

      <form
        onSubmit={handleSearchBlock}
        className="w-full"
        aria-label="Search block or transaction"
      >
        <label htmlFor="sidebar-search" className="sr-only">
          Search block
        </label>
        <input
          id="sidebar-search"
          type="text"
          placeholder="Enter block height or hash"
          value={blockInput}
          onChange={(e) => setBlockInput(e.target.value)}
          className="w-full px-3 py-2 border rounded-md text-sm placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
                     border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
        <button
          type="submit"
          className="mt-3 w-full inline-flex items-center justify-center px-3 py-2 text-sm font-medium
                     bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Search"
        >
          Search block
        </button>
      </form>

      <form
        onSubmit={handleSearchTransaction}
        className="w-full"
        aria-label="Search block or transaction"
      >
        <label htmlFor="sidebar-search" className="sr-only">
          Search transaction
        </label>
        <input
          id="sidebar-search"
          type="text"
          placeholder="Enter transaction id"
          value={transactionInput}
          onChange={(e) => setTransactionInput(e.target.value)}
          className="w-full px-3 py-2 border rounded-md text-sm placeholder-gray-400
                     focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent
                     border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        />
        <button
          type="submit"
          className="mt-3 w-full inline-flex items-center justify-center px-3 py-2 text-sm font-medium
                     bg-purple-500 text-white rounded-md hover:bg-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-400"
          aria-label="Search"
        >
          Search transaction
        </button>
      </form>

      <nav className="mt-2">
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-sm font-medium text-gray-800 dark:text-gray-100
                         hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Home
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
