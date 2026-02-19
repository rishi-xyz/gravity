"use client"

import { useState, useRef, useEffect } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"
import { MessageList } from "./MessageList"
import { ChatInput } from "./ChatInput"
import { ActionCard } from "./ActionCard"

interface ChatContainerProps {
  user: any
  onWalletClick: () => void
}

export function ChatContainer({ user, onWalletClick }: ChatContainerProps) {
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [pendingAction, setPendingAction] = useState<any>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      role: "USER",
      content,
      contentType: "TEXT",
      createdAt: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Simulate AI response with streaming
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        role: "ASSISTANT",
        content: "I understand you'd like to perform a transaction on Starknet. I can help you with that!",
        contentType: "TEXT",
        createdAt: new Date(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleActionConfirm = (actionData: any) => {
    // Handle transaction/NFT minting confirmation
    console.log("Action confirmed:", actionData)
    setPendingAction(null)
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <header className="h-14 border-b border-[#2f2f2f] flex items-center justify-between px-4 bg-[#0d0d0d]">
        <h1 className="text-lg font-medium text-white">Gravity Chat</h1>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onWalletClick}
          className="gap-2 text-gray-300 hover:text-white"
        >
          <Wallet className="h-4 w-4" />
          <span>Connect Wallet</span>
        </Button>
      </header>

      {/* Messages Area */}
      <ScrollArea ref={scrollRef} className="flex-1 px-4 py-6">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
            <div className="w-16 h-16 bg-[#10a37f] rounded-2xl flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-white">G</span>
            </div>
            <h2 className="text-3xl font-semibold text-white">Welcome to Gravity</h2>
            <p className="text-gray-400 max-w-md">
              Your AI assistant on Starknet. I can help you mint NFTs, make transactions, 
              and interact with the blockchain.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8 max-w-3xl">
              <Button 
                variant="outline" 
                className="h-auto py-4 px-4 border-[#2f2f2f] bg-transparent text-left hover:bg-[#2f2f2f]"
                onClick={() => handleSendMessage("Mint an NFT of a cosmic dragon")}
              >
                <div>
                  <div className="text-white text-sm mb-1">🎨 Mint an NFT</div>
                  <div className="text-gray-500 text-xs">Create unique digital art on Starknet</div>
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 px-4 border-[#2f2f2f] bg-transparent text-left hover:bg-[#2f2f2f]"
                onClick={() => handleSendMessage("Check my wallet balance")}
              >
                <div>
                  <div className="text-white text-sm mb-1">💰 Check Balance</div>
                  <div className="text-gray-500 text-xs">View your STRK and token balances</div>
                </div>
              </Button>
              <Button 
                variant="outline" 
                className="h-auto py-4 px-4 border-[#2f2f2f] bg-transparent text-left hover:bg-[#2f2f2f]"
                onClick={() => handleSendMessage("Send 10 STRK to 0x123...")}
              >
                <div>
                  <div className="text-white text-sm mb-1">📤 Send Tokens</div>
                  <div className="text-gray-500 text-xs">Transfer STRK to any address</div>
                </div>
              </Button>
            </div>
          </div>
        ) : (
          <MessageList messages={messages} isLoading={isLoading} />
        )}

        {/* Pending Action Card */}
        {pendingAction && (
          <div className="mt-4">
            <ActionCard 
              action={pendingAction}
              onConfirm={handleActionConfirm}
              onCancel={() => setPendingAction(null)}
            />
          </div>
        )}
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-[#2f2f2f] p-4 bg-[#0d0d0d]">
        <ChatInput 
          input={input}
          setInput={setInput}
          onSend={handleSendMessage}
          isLoading={isLoading}
        />
        <p className="text-center text-xs text-gray-500 mt-2">
          Gravity can make mistakes. Please verify all transactions before confirming.
        </p>
      </div>
    </div>
  )
}
