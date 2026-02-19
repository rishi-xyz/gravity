"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Mic, Send, StopCircle } from "lucide-react"

interface ChatInputProps {
  input: string
  setInput: (value: string) => void
  onSend: (message: string) => void
  isLoading: boolean
}

export function ChatInput({ input, setInput, onSend, isLoading }: ChatInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        const recog = new SpeechRecognition()
        recog.continuous = true
        recog.interimResults = true
        recog.lang = "en-US"
        
        recog.onresult = (event: any) => {
          let finalTranscript = ""
          let interimTranscript = ""
          
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript
            if (event.results[i].isFinal) {
              finalTranscript += transcript
            } else {
              interimTranscript += transcript
            }
          }
          
          if (finalTranscript) {
            setInput((prev) => prev + finalTranscript)
          }
        }
        
        recog.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error)
          setIsRecording(false)
        }
        
        recog.onend = () => {
          setIsRecording(false)
        }
        
        setRecognition(recog)
      }
    }
  }, [setInput])

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSend(input)
      setInput("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const toggleRecording = () => {
    if (!recognition) {
      alert("Speech recognition is not supported in your browser")
      return
    }
    
    if (isRecording) {
      recognition.stop()
      setIsRecording(false)
    } else {
      recognition.start()
      setIsRecording(true)
    }
  }

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="relative flex items-end gap-2 bg-[#2f2f2f] rounded-3xl border border-[#3f3f46] p-3">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Gravity..."
          className="min-h-[24px] max-h-[200px] bg-transparent border-0 text-white placeholder:text-gray-500 focus-visible:ring-0 resize-none py-2 px-2"
          rows={1}
          disabled={isLoading}
        />
        
        <div className="flex items-center gap-1 pb-1">
          {/* Voice Input Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleRecording}
            disabled={isLoading}
            className={`h-8 w-8 rounded-full ${
              isRecording 
                ? "bg-red-500/20 text-red-400 hover:bg-red-500/30" 
                : "text-gray-400 hover:bg-[#3f3f46] hover:text-white"
            }`}
          >
            {isRecording ? (
              <StopCircle className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </Button>

          {/* Send Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className="h-8 w-8 rounded-full bg-[#10a37f] text-white hover:bg-[#0d8c6d] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {isRecording && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs text-red-400">
          Recording... Click stop when done
        </div>
      )}
    </div>
  )
}
