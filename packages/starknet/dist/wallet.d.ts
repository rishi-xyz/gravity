import { ProviderInterface } from "starknet";
export interface WalletCredentials {
    address: string;
    privateKey: string;
    publicKey: string;
}
export declare function generateStarknetWallet(): WalletCredentials;
export declare function encryptPrivateKey(privateKey: string, encryptionKey: string): string;
export declare function decryptPrivateKey(encryptedData: string, encryptionKey: string): string;
export declare function getAccountBalance(address: string, provider: ProviderInterface): Promise<string>;
export declare function formatBalance(balance: string, decimals?: number): string;
//# sourceMappingURL=wallet.d.ts.map