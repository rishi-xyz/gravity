"use client"

import { useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { 
  MessageSquare, 
  Plus, 
  Settings, 
  LogOut, 
  Wallet,
  ChevronLeft,
  ChevronRight
} from "lucide-react"
import Link from "next/link"

export function ChatSidebar() {
  const { data: session } = useSession()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [conversations, setConversations] = useState<any[]>([])

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <aside 
      className={`${isCollapsed ? 'w-16' : 'w-64'} bg-[#0d0d0d] border-r border-[#2f2f2f] flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div className="p-3 flex items-center justify-between">
        {!isCollapsed && (
          <Link href="/" className="flex items-center gap-2 text-white font-semibold">
            <div className="w-6 h-6 bg-[#10a37f] rounded flex items-center justify-center">
              <span className="text-xs font-bold">G</span>
            </div>
            <span>Gravity</span>
          </Link>
        )}
        <Button 
          variant="ghost" 
          size="icon"
          onClick={toggleSidebar}
          className="text-gray-400 hover:text-white"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-3">
        <Button 
          variant="outline" 
          className="w-full justify-start gap-2 border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
        >
          <Plus className="h-4 w-4" />
          {!isCollapsed && <span>New chat</span>}
        </Button>
      </div>

      {/* Conversations List */}
      {!isCollapsed && (
        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1">
            {conversations.length === 0 ? (
              <div className="text-sm text-gray-500 py-4 text-center">
                No conversations yet
              </div>
            ) : (
              conversations.map((conv) => (
                <Button
                  key={conv.id}
                  variant="ghost"
                  className="w-full justify-start gap-2 text-gray-300 hover:bg-[#2f2f2f] hover:text-white"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span className="truncate">{conv.title || "New conversation"}</span>
                </Button>
              ))
            )}
          </div>
        </ScrollArea>
      )}

      {/* Bottom Section */}
      <div className="p-3 border-t border-[#2f2f2f]">
        {!isCollapsed && (
          <>
            <Button 
              variant="ghost" 
              className="w-full justify-start gap-2 text-gray-300 hover:bg-[#2f2f2f] hover:text-white mb-1"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Button>
            <Separator className="my-2 bg-[#2f2f2f]" />
          </>
        )}
        
        <Button 
          variant="ghost" 
          onClick={() => signOut()}
          className={`${isCollapsed ? 'w-full justify-center' : 'w-full justify-start gap-2'} text-gray-300 hover:bg-[#2f2f2f] hover:text-white`}
        >
          <LogOut className="h-4 w-4" />
          {!isCollapsed && <span>Log out</span>}
        </Button>
      </div>
    </aside>
  )
}
