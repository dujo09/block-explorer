import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { getTransactionByTxid } from "../services/api";
import HashInline from "../components/HashInline";

export default function TransactionDetails() {
  const { txid } = useParams();
  const [tx, setTx] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTx() {
      try {
        setLoading(true);
        const res = await getTransactionByTxid(txid);
        const data = await res.data;
        console.log(data);
        setTx(data);
        setLoading(false);
      } catch (err) {
        setError(err.response.data.detail);
      } finally {
        setLoading(false);
      }
    }
    fetchTx();
  }, [txid]);

  function formatBtc(v) {
    if (v === undefined || v === null) return "—";
    return Number(v)
      .toFixed(8)
      .replace(/\.?0+$/, "");
  }

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Loading transaction...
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

  if (!tx) {
    return (
      <div className="p-6 max-w-5xl mx-auto">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          No transaction data.
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Transaction{" "}
            <span className="font-mono text-sm">{/* keep readable */}</span>
          </h2>
        </div>
      </header>

      <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Transaction ID
              </div>
              <div className="mt-1 font-mono text-sm text-gray-900 dark:text-gray-100 break-all">
                <HashInline text={tx.txid || txid} max={80} />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {tx.blockhash && (
                <Link
                  to={`/block/${tx.blockhash}`}
                  className="inline-flex items-center px-3 py-1 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  View Block
                </Link>
              )}
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Size: {tx.size ?? "—"}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 rounded-md bg-indigo-50 dark:bg-indigo-900/20">
              <div className="text-xs text-gray-600 dark:text-gray-300">
                Block Height
              </div>
              <div className="mt-1 font-semibold text-gray-900 dark:text-white">
                {tx.block.height ?? "—"}
              </div>
            </div>

            <div className="p-3 rounded-md bg-purple-50 dark:bg-purple-900/20">
              <div className="text-xs text-gray-600 dark:text-gray-300">
                Time
              </div>
              <div className="mt-1 text-sm text-gray-900 dark:text-white">
                {tx.time ? new Date(tx.time * 1000).toLocaleString() : "—"}
              </div>
            </div>

            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800/40">
              <div className="text-xs text-gray-600 dark:text-gray-300">
                Confirmations
              </div>
              <div className="mt-1 font-semibold text-gray-900 dark:text-white">
                {tx.confirmations ?? "—"}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Inputs
        </h3>
        {tx.vin && tx.vin.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {tx.vin.map((input, idx) => (
              <li
                key={idx}
                className="p-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 flex items-start gap-3"
              >
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 font-semibold text-sm">
                  {input.coinbase ? "C" : idx + 1}
                </div>
                <div className="flex-1">
                  {input.coinbase ? (
                    <div className="text-sm text-gray-700 dark:text-gray-200 break-words">
                      <span className="font-medium">Coinbase:</span>{" "}
                      <span className="font-mono wrap-anywhere">
                        {input.coinbase}
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="text-sm text-gray-700 dark:text-gray-200">
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          From
                        </span>{" "}
                        <span className="font-mono">
                          {input.txid}:{input.vout}
                        </span>
                      </div>
                      {input.scriptSig && input.scriptSig.asm && (
                        <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 break-words">
                          <span className="font-medium">Script:</span>{" "}
                          {input.scriptSig.asm}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            No inputs available.
          </p>
        )}
      </section>

      <section className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow-sm">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
          Outputs
        </h3>

        {tx.vout && tx.vout.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {tx.vout.map((output, idx) => (
              <li
                key={idx}
                className="p-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-sm text-gray-700 dark:text-gray-200">
                    <span className="mr-2 inline-block w-8 text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                      {idx + 1}
                    </span>
                    <span className="font-medium">
                      {formatBtc(output.value)} BTC
                    </span>
                    <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                      ({output.n})
                    </span>
                  </div>

                  <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 break-words">
                    {output.scriptPubKey && output.scriptPubKey.address ? (
                      <span className="font-mono">
                        {output.scriptPubKey.address}
                      </span>
                    ) : (
                      <span className="italic">unparsed address / script</span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            No outputs available.
          </p>
        )}
      </section>
    </div>
  );
}
