"use client"

import { ChatMessage } from "@/types"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Copy, ThumbsUp, ThumbsDown, RotateCcw } from "lucide-react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { toast } from "sonner"

interface MessageBubbleProps {
  message: ChatMessage
  isLast: boolean
}

export function MessageBubble({ message, isLast }: MessageBubbleProps) {
  const isUser = message.role === "USER"

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content)
    toast.success("Copied to clipboard")
  }

  return (
    <div className={`py-6 ${isUser ? 'bg-transparent' : 'bg-[#171717]'} -mx-4 px-4`}>
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {isUser ? (
            <Avatar className="h-8 w-8 bg-[#5436da]">
              <AvatarFallback className="bg-[#5436da] text-white text-sm">
                U
              </AvatarFallback>
            </Avatar>
          ) : (
            <Avatar className="h-8 w-8 bg-[#10a37f]">
              <AvatarFallback className="bg-[#10a37f] text-white text-sm font-bold">
                G
              </AvatarFallback>
            </Avatar>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="font-medium text-sm mb-1 text-gray-300">
            {isUser ? "You" : "Gravity"}
          </div>
          
          <div className="prose prose-invert prose-sm max-w-none">
            {message.contentType === "TEXT" ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            ) : message.contentType === "VOICE" ? (
              <div className="flex items-center gap-2 text-gray-400">
                <span>🔊 Voice message</span>
              </div>
            ) : (
              <div className="text-gray-400">{message.content}</div>
            )}
          </div>

          {/* Action Buttons (only for AI messages) */}
          {!isUser && isLast && (
            <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-7 w-7 text-gray-400 hover:text-white"
                onClick={handleCopy}
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-7 w-7 text-gray-400 hover:text-white"
              >
                <ThumbsUp className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-7 w-7 text-gray-400 hover:text-white"
              >
                <ThumbsDown className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-7 w-7 text-gray-400 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
