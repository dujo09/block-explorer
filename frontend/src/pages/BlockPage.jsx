// src/pages/BlockPage.js
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getBlockByHeight, getBlockByHash } from "../service";

function BlockPage() {
  const { height, hash } = useParams();
  const [block, setBlock] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setBlock(null);
    setError(null);
    if (height) {
      getBlockByHeight(height)
        .then((res) => setBlock(res.data))
        .catch((err) =>
          setError("Blok nije pronađen ili je visina izvan raspona")
        );
    } else if (hash) {
      getBlockByHash(hash)
        .then((res) => {
          console.log(res.data);
          setBlock(res.data);
        })
        .catch((err) => setError("Blok nije pronađen ili je hash neispravan"));
    }
  }, [height, hash]);

  if (error) {
    return <div className="p-6 text-red-600">Greška: {error}</div>;
  }
  if (!block) {
    return <div className="p-6">Učitavanje...</div>;
  }

  return (
    <div className="p-6 space-y-2">
      <h2 className="text-xl font-semibold">Detalji bloka</h2>
      <p>
        <strong>ID bloka:</strong> {block.hash}
      </p>
      <p>
        <strong>Visina (height):</strong> {block.height}
      </p>
      <p>
        <strong>Broj transakcija:</strong> {block.nTx}
      </p>
      <p>
        <strong>Vrijeme:</strong> {new Date(block.time * 1000).toLocaleString()}
      </p>
      <div>
        <strong>Transakcije (ID):</strong>
        <ul className="list-disc list-inside">
          {block.tx.map((txid) => (
            <li key={txid} className="text-blue-600">
              {txid}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BlockPage;
