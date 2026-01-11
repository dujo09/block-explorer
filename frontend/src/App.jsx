import { useState } from "react";
import BlockDetails from "./pages/BlockDetails";
import TransactionDetails from "./pages/TransactionDetails";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";
import { Route, Routes } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/block/:identifier" element={<BlockDetails />} />
          <Route path="/tx/:txid" element={<TransactionDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
