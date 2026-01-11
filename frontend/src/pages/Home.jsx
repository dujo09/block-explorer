import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  getBitcoinPricesLastMonth,
  getBlockByHeight,
  getBlockchainInfo,
  getMempool,
} from "../services/api";
import HashInline from "../components/HashInline";

export default function Home() {
  const [chainInfo, setChainInfo] = useState(null);
  const [mempool, setMempool] = useState(null);
  const [latestBlocks, setLatestBlocks] = useState([]);
  const [priceData, setPriceData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const blocks = [];
        for (let i = chainInfo?.blocks; i >= chainInfo?.blocks - 5; --i) {
          const block = await getBlockByHeight(i);
          blocks.push(block.data);
        }

        console.log(blocks);
        setLatestBlocks(blocks);
      } catch (err) {
        setError(err.response.data.detail);
      }
    }
    fetchData();
  }, [chainInfo]);

  useEffect(() => {
    async function fetchData() {
      try {
        const blockchainInfo = await getBlockchainInfo();
        console.log(blockchainInfo.data);
        setChainInfo(blockchainInfo.data);

        const mempool = await getMempool();
        setMempool(mempool.data);

        const bitcoinPrices = await getBitcoinPricesLastMonth();
        console.log(bitcoinPrices.data);
        const data = bitcoinPrices.data.prices.map((item) => {
          const date = new Date(item[0]);
          return { date: date.toLocaleDateString(), price: item[1] };
        });
        setPriceData(data);
      } catch (error) {
        setError(error.message);
      }
    }
    fetchData();
  }, []);

  if (error) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="rounded-md bg-red-50 dark:bg-red-900/30 p-4 border border-red-100 dark:border-red-800">
          <div className="text-red-700 dark:text-red-300 font-medium">
            Error
          </div>
          <div className="text-sm text-red-600 dark:text-red-200 mt-1">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!chainInfo || !mempool) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <main className="overflow-y-clip flex-1 p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <header className="flex items-start justify-between gap-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Blockchain Info
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-3 py-1 rounded-full bg-linear-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium">
              Chain: {chainInfo.chain}
            </div>
            <div className="px-3 py-1 rounded-full bg-white/60 dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
              Height: {chainInfo.blocks}
            </div>
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
              <h2 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Network Summary
              </h2>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-3 rounded-md bg-indigo-50 dark:bg-indigo-900/20">
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    Current Height
                  </div>
                  <div className="mt-1 font-semibold text-gray-900 dark:text-white">
                    {chainInfo.blocks}
                  </div>
                </div>
                <div className="p-3 rounded-md bg-purple-50 dark:bg-purple-900/20">
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    Difficulty
                  </div>
                  <div className="mt-1 font-semibold text-gray-900 dark:text-white">
                    {chainInfo.difficulty}
                  </div>
                </div>
                <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800/40">
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    Mempool Size
                  </div>
                  <div className="mt-1 font-semibold text-gray-900 dark:text-white">
                    {mempool.size || "—"}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Latest Blocks
              </h3>
              <ul className="mt-3 space-y-3">
                {latestBlocks.map((block) => (
                  <li
                    key={block.hash}
                    className="flex items-center justify-between gap-4 p-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <div>
                      <div className="text-sm text-gray-700 dark:text-gray-200">
                        Height{" "}
                        <span className="font-medium">{block.height}</span>
                      </div>
                      <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Hash: <HashInline text={block.hash} />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/block/${block.hash}`}
                        className="inline-flex items-center px-3 py-1 text-sm font-medium rounded-md
                                   bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none"
                      >
                        View
                      </Link>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {block.tx ? block.tx.length : 0} tx
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                Latest Transactions (from newest block)
              </h3>

              {latestBlocks.length > 0 &&
              latestBlocks[0].tx &&
              latestBlocks[0].tx.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {latestBlocks[0].tx.slice(0, 10).map((txid) => (
                    <li
                      key={txid}
                      className="flex items-center justify-between gap-4 p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      <div className="text-xs text-gray-700 dark:text-gray-200">
                        <HashInline text={txid} max={36} />
                      </div>
                      <Link
                        to={`/tx/${txid}`}
                        className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        View TX
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                  No transactions found.
                </p>
              )}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  Bitcoin Price (EUR) — 30d
                </h3>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  coingecko
                </div>
              </div>

              <div className="mt-4 w-full h-64">
                {priceData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={priceData}
                      margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e6e6e6" />
                      <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                      <YAxis tickFormatter={(v) => v} width={60} />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#6D28D9"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full text-sm text-gray-500">
                    Loading chart...
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Last updated
              </div>
              <div className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">
                {new Date().toLocaleString()}
              </div>
              <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                Prices provided by CoinGecko. Chart shows closing price in EUR.
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
