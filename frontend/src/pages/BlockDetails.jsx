import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlockByHash, getBlockByHeight } from "../services/api";
import HashInline from "../components/HashInline";

export default function BlockDetails() {
  const { identifier } = useParams();
  const [block, setBlock] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlock() {
      setLoading(true);
      try {
        if (/^\d+$/.test(identifier)) {
          const res = await getBlockByHeight(identifier);
          const data = await res.data;
          setBlock(data);
        } else {
          const res = await getBlockByHash(identifier);
          const data = await res.data;
          setBlock(data);
        }
      } catch (err) {
        setError(err.response.data.detail);
      } finally {
        setLoading(false);
      }
    }
    fetchBlock();
  }, [identifier]);

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Loading block...
        </div>
      </div>
    );
  }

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

  if (!block) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          No block data available.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Block{" "}
            <span className="text-indigo-600 dark:text-indigo-300">
              #{block.height}
            </span>
          </h2>
        </div>
      </header>

      <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="col-span-2">
            <div className="text-xs text-gray-500 dark:text-gray-400">Hash</div>
            <div className="mt-1 flex items-center gap-3">
              <HashInline text={block.hash} max={80} />
            </div>
          </div>

          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Time</div>
            <div className="mt-1 font-medium text-gray-900 dark:text-gray-100">
              {block.time ? new Date(block.time * 1000).toLocaleString() : "—"}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-md bg-indigo-50 dark:bg-indigo-900/20">
            <div className="text-xs text-gray-600 dark:text-gray-300">
              Height
            </div>
            <div className="mt-1 font-semibold text-gray-900 dark:text-white">
              {block.height}
            </div>
          </div>
          <div className="p-3 rounded-md bg-purple-50 dark:bg-purple-900/20">
            <div className="text-xs text-gray-600 dark:text-gray-300">Size</div>
            <div className="mt-1 font-semibold text-gray-900 dark:text-white">
              {block.size ?? "—"}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Transactions
            </div>
            <div className="mt-1 font-medium text-gray-900 dark:text-gray-100">
              {block.tx?.length ?? 0}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
            Transaction IDs
          </h3>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {block.tx?.length ?? 0} total
          </div>
        </div>

        <div className="mt-4">
          {Array.isArray(block.tx) && block.tx.length > 0 ? (
            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              {block.tx.map((txid, idx) => (
                <li
                  key={txid}
                  className="flex items-center justify-between gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 font-semibold text-sm">
                      {idx + 1}
                    </div>
                    <div className="text-sm text-gray-700 dark:text-gray-200 break-words">
                      <HashInline text={txid} max={80} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link
                      to={`/tx/${txid}`}
                      className="text-sm text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      View TX
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No transactions found for this block.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
