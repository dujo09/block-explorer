import axios from "axios";

const baseURL = "http://localhost:8000";

const api = axios.create({
  baseURL,
  timeout: 20000,
});

export async function getBlockchainInfo() {
  return await api.get("/network/blockchaininfo");
}

export async function getMempool() {
  return await api.get("/network/mempool");
}

export async function getBlockByHash(blockHash) {
  return await api.get(`/blocks/${blockHash}`);
}

export async function getBlockByHeight(height) {
  return await api.get(`/blocks/height/${height}`);
}

export async function getBitcoinPricesLastMonth() {
  return await api.get("/network/bitcoin-prices-last-month");
}

export async function getTransactionByTxid(txid) {
  return await api.get(`/transactions/${txid}`);
}
