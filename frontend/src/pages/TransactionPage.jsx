import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getTransactionById } from "../service";

function TransactionPage() {
  const { txid } = useParams();
  const [tx, setTx] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTx(null);
    setError(null);
    getTransactionById(txid)
      .then((res) => {
        console.log(res.data);
        setTx(res.data);
      })
      .catch((err) =>
        setError("Transakcija nije pronađena ili je ID neispravan")
      );
  }, [txid]);

  if (error) {
    return <div className="p-6 text-red-600">Greška: {error}</div>;
  }
  if (!tx) {
    return <div className="p-6">Učitavanje...</div>;
  }

  return (
    <div className="p-6 space-y-2">
      <h2 className="text-xl font-semibold">Detalji transakcije</h2>
      <p>
        <strong>ID transakcije:</strong> {tx.hash}
      </p>
      <p>
        <strong>Veličina:</strong> {tx.size} bajtova
      </p>
      <p>
        <strong>Vrijeme:</strong> {new Date(tx.time * 1000).toLocaleString()}
      </p>
      <div>
        <strong>Ulazi (inputs):</strong>
        <ul className="list-disc list-inside">
          {tx.vin.map((input, index) => (
            <li key={index}>
              txid: {input.txid} | #{input.vout}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <strong>Izlazi (outputs):</strong>
        <ol className="list-disc list-inside">
          {tx.vout.map((output, index) => (
            <li key={index}>
              Adresa: {output.scriptPubKey?.address} | Iznos: {output.value} BTC
              | #{output.n}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default TransactionPage;
