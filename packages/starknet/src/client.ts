import { RpcProvider } from "starknet"

const STARKNET_RPC_URL =
  process.env.STARKNET_RPC_URL ||
  "https://starknet-sepolia.infura.io/v3/YOUR_INFURA_KEY"
const STARKNET_NETWORK = process.env.STARKNET_NETWORK || "sepolia"

export const provider = new RpcProvider({
  nodeUrl: STARKNET_RPC_URL,
})

export function getExplorerUrl(txHash: string): string {
  const baseUrl =
    STARKNET_NETWORK === "mainnet"
      ? "https://starkscan.co"
      : "https://sepolia.starkscan.co"
  return `${baseUrl}/tx/${txHash}`
}

export function getAccountExplorerUrl(address: string): string {
  const baseUrl =
    STARKNET_NETWORK === "mainnet"
      ? "https://starkscan.co"
      : "https://sepolia.starkscan.co"
  return `${baseUrl}/contract/${address}`
}

export function getProvider(): RpcProvider {
  return provider
}

export function getNetwork(): string {
  return STARKNET_NETWORK
}
