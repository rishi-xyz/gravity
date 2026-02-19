import { Provider, RpcProvider } from "starknet"

const STARKNET_RPC_URL = process.env.STARKNET_RPC_URL || "https://starknet-sepolia.infura.io/v3/YOUR_INFURA_KEY"
const STARKNET_NETWORK = process.env.STARKNET_NETWORK || "sepolia"

export const provider = new RpcProvider({
  nodeUrl: STARKNET_RPC_URL,
})

export const getExplorerUrl = (txHash: string) => {
  const baseUrl = STARKNET_NETWORK === "mainnet" 
    ? "https://starkscan.co" 
    : "https://sepolia.starkscan.co"
  return `${baseUrl}/tx/${txHash}`
}

export const getAccountExplorerUrl = (address: string) => {
  const baseUrl = STARKNET_NETWORK === "mainnet" 
    ? "https://starkscan.co" 
    : "https://sepolia.starkscan.co"
  return `${baseUrl}/contract/${address}`
}
