// src/pages/HomePage.js
import React, { useEffect, useState } from "react";
import { getBlockchain, getMempool } from "../service";

export default function HomePage() {
  const [blockchain, setBlockchain] = useState(null);
  const [mempool, setMempool] = useState(null);
  const [loadingChain, setLoadingChain] = useState(true);
  const [loadingMempool, setLoadingMempool] = useState(true);
  const [errorChain, setErrorChain] = useState(null);
  const [errorMempool, setErrorMempool] = useState(null);

  useEffect(() => {
    setLoadingChain(true);
    setErrorChain(null);
    getBlockchain()
      .then((res) => setBlockchain(res.data))
      .catch((err) => {
        console.error("getBlockchain error:", err);
        setErrorChain("Ne mogu dohvatiti podatke o blockchainu.");
      })
      .finally(() => setLoadingChain(false));

    setLoadingMempool(true);
    setErrorMempool(null);
    getMempool()
      .then((res) => setMempool(res.data))
      .catch((err) => {
        console.error("getMempool error:", err);
        setErrorMempool("Ne mogu dohvatiti podatke o mempoolu.");
      })
      .finally(() => setLoadingMempool(false));
  }, []);

  const fmt = (v) => (typeof v === "number" ? v.toLocaleString() : v ?? "N/P");

  return (
    <div className="p-6 pb-32 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Pregled Bitcoin mreže</h1>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Blockchain</h2>

        {loadingChain ? (
          <div>Učitavanje podataka o blockchainu...</div>
        ) : errorChain ? (
          <div className="text-red-600">{errorChain}</div>
        ) : blockchain ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4  rounded bg-white">
              <p>
                <strong>Lanac (chain):</strong> {blockchain.chain ?? "N/P"}
              </p>
              <p>
                <strong>Blokovi (blocks):</strong> {fmt(blockchain.blocks)}
              </p>
              <p>
                <strong>Headeri (headers):</strong> {fmt(blockchain.headers)}
              </p>
            </div>

            <div className="p-4  rounded bg-white">
              <p>
                <strong>Težina (difficulty):</strong>{" "}
                {blockchain.difficulty ?? "N/P"}
              </p>
              <p>
                <strong>Najbolji hash:</strong>{" "}
                <span className="break-words">
                  {blockchain.bestblockhash ??
                    blockchain.bestBlockHash ??
                    "N/P"}
                </span>
              </p>
            </div>
          </div>
        ) : (
          <div>Podaci nisu dostupni.</div>
        )}
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Mempool</h2>

        {loadingMempool ? (
          <div>Učitavanje podataka o mempoolu...</div>
        ) : errorMempool ? (
          <div className="text-red-600">{errorMempool}</div>
        ) : mempool ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4  bg-white">
              <p>
                <strong>Broj transakcija (size):</strong> {fmt(mempool.size)}
              </p>
              <p>
                <strong>Ukupno bajtova (bytes):</strong> {fmt(mempool.bytes)}
              </p>
            </div>

            <div className="p-4  bg-white">
              <p>
                <strong>MemPool memorija (usage):</strong> {fmt(mempool.usage)}
              </p>
              <p>
                <strong>Minimalna naknada (mempoolminfee):</strong>{" "}
                {mempool.mempoolminfee ?? mempool.mempoolMinFee ?? "N/P"}
              </p>
            </div>
          </div>
        ) : (
          <div>Podaci nisu dostupni.</div>
        )}
      </section>
    </div>
  );
}
