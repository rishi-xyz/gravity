import { MessageRole, ContentType, ActionType, ActionStatus, WalletType, MintStatus, TransactionType, TransactionStatus } from "@prisma/client"

export type { MessageRole, ContentType, ActionType, ActionStatus, WalletType, MintStatus, TransactionType, TransactionStatus }

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  contentType: ContentType
  actionType?: ActionType
  actionData?: any
  actionStatus?: ActionStatus
  createdAt: Date
}

export interface Conversation {
  id: string
  title?: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface WalletInfo {
  address: string
  type: WalletType
  balance: string
  isConnected: boolean
}

export interface NFTData {
  id: string
  name: string
  description?: string
  imageUrl: string
  tokenId?: string
  contractAddress?: string
  mintStatus: MintStatus
  prompt?: string
}

export interface TransactionData {
  id: string
  type: TransactionType
  status: TransactionStatus
  hash?: string
  amount?: string
  tokenSymbol?: string
  fromAddress: string
  toAddress?: string
  gasFee?: string
  createdAt: Date
}

export interface ActionCardData {
  type: ActionType
  title: string
  description: string
  data: any
  status: ActionStatus
}
