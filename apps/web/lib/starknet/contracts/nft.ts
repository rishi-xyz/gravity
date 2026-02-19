import { CallData, Uint256, cairo } from "starknet"

// Example NFT contract ABI (ERC-721)
export const NFT_CONTRACT_ABI = [
  {
    name: "mint",
    type: "function",
    inputs: [
      { name: "to", type: "felt" },
      { name: "token_id", type: "Uint256" },
      { name: "uri", type: "felt" },
    ],
    outputs: [],
  },
  {
    name: "tokenURI",
    type: "function",
    inputs: [{ name: "token_id", type: "Uint256" }],
    outputs: [{ name: "uri", type: "felt" }],
  },
  {
    name: "ownerOf",
    type: "function",
    inputs: [{ name: "token_id", type: "Uint256" }],
    outputs: [{ name: "owner", type: "felt" }],
  },
]

export function createMintCall(
  contractAddress: string,
  to: string,
  tokenId: string,
  metadataUri: string
) {
  return {
    contractAddress,
    entrypoint: "mint",
    calldata: CallData.compile({
      to,
      token_id: cairo.uint256(tokenId),
      uri: metadataUri,
    }),
  }
}

export function createTokenURICall(contractAddress: string, tokenId: string) {
  return {
    contractAddress,
    entrypoint: "tokenURI",
    calldata: CallData.compile({
      token_id: cairo.uint256(tokenId),
    }),
  }
}

export function createOwnerOfCall(contractAddress: string, tokenId: string) {
  return {
    contractAddress,
    entrypoint: "ownerOf",
    calldata: CallData.compile({
      token_id: cairo.uint256(tokenId),
    }),
  }
}
