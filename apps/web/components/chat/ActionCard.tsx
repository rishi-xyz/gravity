"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Wallet, Image, AlertCircle } from "lucide-react"
import { ActionType, ActionStatus } from "@/types"

interface ActionCardProps {
  action: {
    type: ActionType
    title: string
    description: string
    data: any
    status: ActionStatus
  }
  onConfirm: (data: any) => void
  onCancel: () => void
}

export function ActionCard({ action, onConfirm, onCancel }: ActionCardProps) {
  const getActionIcon = () => {
    switch (action.type) {
      case "MINT_NFT":
        return <Image className="h-5 w-5" />
      case "SEND_TRANSACTION":
        return <ArrowRight className="h-5 w-5" />
      case "GET_BALANCE":
        return <Wallet className="h-5 w-5" />
      default:
        return <AlertCircle className="h-5 w-5" />
    }
  }

  const getActionColor = () => {
    switch (action.status) {
      case "PENDING":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "PROCESSING":
        return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "COMPLETED":
        return "bg-green-500/20 text-green-400 border-green-500/50"
      case "FAILED":
        return "bg-red-500/20 text-red-400 border-red-500/50"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/50"
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="bg-[#1f1f1f] border-[#2f2f2f]">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#10a37f]/20 rounded-lg text-[#10a37f]">
                {getActionIcon()}
              </div>
              <div>
                <CardTitle className="text-white text-base">{action.title}</CardTitle>
                <CardDescription className="text-gray-400 text-sm">
                  {action.description}
                </CardDescription>
              </div>
            </div>
            <Badge variant="outline" className={getActionColor()}>
              {action.status}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pb-4">
          {action.type === "MINT_NFT" && action.data && (
            <div className="space-y-3">
              {action.data.imageUrl && (
                <div className="relative aspect-video rounded-lg overflow-hidden bg-[#2f2f2f]">
                  <img 
                    src={action.data.imageUrl} 
                    alt="NFT Preview" 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-gray-400">Name:</div>
                <div className="text-white">{action.data.name}</div>
                {action.data.description && (
                  <>
                    <div className="text-gray-400">Description:</div>
                    <div className="text-white">{action.data.description}</div>
                  </>
                )}
              </div>
            </div>
          )}

          {action.type === "SEND_TRANSACTION" && action.data && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">From:</span>
                <span className="text-white font-mono">{action.data.from}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">To:</span>
                <span className="text-white font-mono">{action.data.to}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Amount:</span>
                <span className="text-white">{action.data.amount} {action.data.token || "STRK"}</span>
              </div>
              {action.data.gasFee && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Gas Fee:</span>
                  <span className="text-white">{action.data.gasFee} STRK</span>
                </div>
              )}
            </div>
          )}

          {action.type === "GET_BALANCE" && action.data && (
            <div className="text-center py-4">
              <div className="text-3xl font-bold text-white mb-1">
                {action.data.balance} {action.data.token}
              </div>
              <div className="text-gray-400 text-sm">{action.data.address}</div>
            </div>
          )}
        </CardContent>

        <CardFooter className="flex gap-2 pt-0">
          <Button 
            variant="outline" 
            onClick={onCancel}
            className="flex-1 border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
          >
            Cancel
          </Button>
          <Button 
            onClick={() => onConfirm(action.data)}
            className="flex-1 bg-[#10a37f] hover:bg-[#0d8c6d] text-white"
          >
            {action.type === "MINT_NFT" ? "Mint NFT" : 
             action.type === "SEND_TRANSACTION" ? "Confirm Transaction" : 
             "Execute"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
