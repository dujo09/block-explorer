import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

export function getBlockByHeight(height) {
  return api.get(`/blocks/height/${height}`);
}
export function getBlockByHash(hash) {
  return api.get(`/blocks/${hash}`);
}
export function getTransactionById(txid) {
  return api.get(`/transactions/${txid}`);
}
export function getBlockchain() {
  return api.get(`/network/blockchaininfo`);
}
export function getMempool() {
  return api.get(`/network/mempool`);
}

export default api;
