"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.provider = void 0;
exports.getExplorerUrl = getExplorerUrl;
exports.getAccountExplorerUrl = getAccountExplorerUrl;
exports.getProvider = getProvider;
exports.getNetwork = getNetwork;
const starknet_1 = require("starknet");
const STARKNET_RPC_URL = process.env.STARKNET_RPC_URL ||
    "https://starknet-sepolia.infura.io/v3/YOUR_INFURA_KEY";
const STARKNET_NETWORK = process.env.STARKNET_NETWORK || "sepolia";
exports.provider = new starknet_1.RpcProvider({
    nodeUrl: STARKNET_RPC_URL,
});
function getExplorerUrl(txHash) {
    const baseUrl = STARKNET_NETWORK === "mainnet"
        ? "https://starkscan.co"
        : "https://sepolia.starkscan.co";
    return `${baseUrl}/tx/${txHash}`;
}
function getAccountExplorerUrl(address) {
    const baseUrl = STARKNET_NETWORK === "mainnet"
        ? "https://starkscan.co"
        : "https://sepolia.starkscan.co";
    return `${baseUrl}/contract/${address}`;
}
function getProvider() {
    return exports.provider;
}
function getNetwork() {
    return STARKNET_NETWORK;
}
//# sourceMappingURL=client.js.map