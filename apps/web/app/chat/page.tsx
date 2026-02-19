"use client"

import { useState, useRef, useEffect } from "react"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { ChatSidebar } from "@/components/chat/ChatSidebar"
import { ChatContainer } from "@/components/chat/ChatContainer"
import { WalletPanel } from "@/components/wallet/WalletPanel"

export default function ChatPage() {
  const { data: session, status } = useSession()
  const [isWalletPanelOpen, setIsWalletPanelOpen] = useState(false)

  if (status === "loading") {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0d0d0d]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#10a37f]"></div>
      </div>
    )
  }

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="flex h-screen bg-[#0d0d0d]">
      <ChatSidebar />
      
      <main className="flex-1 flex flex-col relative">
        <ChatContainer 
          user={session.user}
          onWalletClick={() => setIsWalletPanelOpen(true)}
        />
      </main>

      <WalletPanel 
        isOpen={isWalletPanelOpen}
        onClose={() => setIsWalletPanelOpen(false)}
        userId={session.user.id}
      />
    </div>
  )
}
