import { ec, encode, hash, num, ProviderInterface } from "starknet"

export interface WalletCredentials {
  address: string
  privateKey: string
  publicKey: string
}

export function generateStarknetWallet(): WalletCredentials {
  // Generate a random private key
  const privateKey = ec.starkCurve.utils.randomPrivateKey()

  // Get the public key
  const publicKey = ec.starkCurve.getStarkKey(privateKey)

  // Calculate the address (using Starknet's address calculation)
  // For simplicity, using a standard account class hash
  const address = hash.calculateContractAddressFromHash(
    publicKey,
    "0x075cf69e869c38d3985d89ab54fd442c684d85d1be589154e22ddfe45383432b", // Standard account class hash
    [publicKey],
    0
  )

  return {
    address: encode.addHexPrefix(num.toHex(address)),
    privateKey: encode.addHexPrefix(num.toHex(privateKey as any)),
    publicKey: encode.addHexPrefix(num.toHex(publicKey as any)),
  }
}

export function encryptPrivateKey(
  privateKey: string,
  encryptionKey: string
): string {
  // In production, use proper encryption (e.g., AES-256-GCM)
  // This is a simplified version for demonstration
  const crypto = require("crypto")
  const algorithm = "aes-256-gcm"
  const iv = crypto.randomBytes(16)
  const cipher = crypto.createCipher(algorithm, encryptionKey)

  let encrypted = cipher.update(privateKey, "utf8", "hex")
  encrypted += cipher.final("hex")

  const authTag = cipher.getAuthTag()

  return iv.toString("hex") + ":" + authTag.toString("hex") + ":" + encrypted
}

export function decryptPrivateKey(
  encryptedData: string,
  encryptionKey: string
): string {
  const crypto = require("crypto")
  const algorithm = "aes-256-gcm"

  const parts = encryptedData.split(":")
  const iv = Buffer.from(parts[0], "hex")
  const authTag = Buffer.from(parts[1], "hex")
  const encrypted = parts[2]

  const decipher = crypto.createDecipher(algorithm, encryptionKey)
  decipher.setAuthTag(authTag)

  let decrypted = decipher.update(encrypted, "hex", "utf8")
  decrypted += decipher.final("utf8")

  return decrypted
}

export async function getAccountBalance(
  address: string,
  provider: ProviderInterface
): Promise<string> {
  try {
    // Get ETH/STRK balance
    const result = await provider.callContract({
      contractAddress: address,
      entrypoint: "get_balance",
      calldata: [],
    })
    return result.toString()
  } catch (error) {
    console.error("Error fetching balance:", error)
    return "0"
  }
}

export function formatBalance(balance: string, decimals: number = 18): string {
  const value = BigInt(balance)
  const divisor = BigInt(10 ** decimals)
  const integerPart = value / divisor
  const fractionalPart = value % divisor

  const fractionalStr = fractionalPart.toString().padStart(decimals, "0")
  const trimmedFractional = fractionalStr.replace(/0+$/, "")

  if (trimmedFractional) {
    return `${integerPart}.${trimmedFractional}`
  }
  return integerPart.toString()
}
