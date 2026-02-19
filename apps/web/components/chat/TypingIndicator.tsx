export function TypingIndicator() {
  return (
    <div className="py-6 bg-[#171717] -mx-4 px-4">
      <div className="max-w-3xl mx-auto flex gap-4">
        <div className="flex-shrink-0">
          <div className="h-8 w-8 bg-[#10a37f] rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">G</span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 pt-2">
          <div className="w-2 h-2 bg-gray-500 rounded-full typing-dot"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full typing-dot"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full typing-dot"></div>
        </div>
      </div>
    </div>
  )
}
