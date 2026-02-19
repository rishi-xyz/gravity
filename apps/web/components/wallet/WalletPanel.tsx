"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { 
  X, 
  Wallet, 
  Shield, 
  ExternalLink, 
  Copy,
  RefreshCw
} from "lucide-react"
import { toast } from "sonner"

interface WalletPanelProps {
  isOpen: boolean
  onClose: () => void
  userId: string
}

export function WalletPanel({ isOpen, onClose, userId }: WalletPanelProps) {
  const [activeWallet, setActiveWallet] = useState<"custodial" | "user">("custodial")
  const [custodialWallet, setCustodialWallet] = useState<any>(null)
  const [userWallet, setUserWallet] = useState<any>(null)

  if (!isOpen) return null

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
    toast.success("Address copied")
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-[#171717] border-l border-[#2f2f2f] shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[#2f2f2f] flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Wallet
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <Tabs defaultValue="custodial" className="w-full">
          <TabsList className="w-full bg-[#2f2f2f] mb-4">
            <TabsTrigger 
              value="custodial" 
              className="flex-1 data-[state=active]:bg-[#10a37f] data-[state=active]:text-white"
            >
              <Shield className="h-4 w-4 mr-2" />
              Custodial
            </TabsTrigger>
            <TabsTrigger 
              value="user"
              className="flex-1 data-[state=active]:bg-[#10a37f] data-[state=active]:text-white"
            >
              <Wallet className="h-4 w-4 mr-2" />
              Your Wallet
            </TabsTrigger>
          </TabsList>

          <TabsContent value="custodial" className="space-y-4">
            {!custodialWallet ? (
              <Card className="bg-[#1f1f1f] border-[#2f2f2f]">
                <CardHeader>
                  <CardTitle className="text-white text-base">Create Custodial Wallet</CardTitle>
                  <CardDescription className="text-gray-400">
                    We&apos;ll create a Starknet wallet for you. Deposit funds to start using AI-powered transactions.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-[#10a37f] hover:bg-[#0d8c6d] text-white"
                    onClick={() => {/* Create wallet */}}
                  >
                    Create Wallet
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <Card className="bg-[#1f1f1f] border-[#2f2f2f]">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Balance</div>
                      <div className="text-3xl font-bold text-white mb-4">
                        {custodialWallet.balance} STRK
                      </div>
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <code className="bg-[#2f2f2f] px-2 py-1 rounded text-gray-300">
                          {formatAddress(custodialWallet.address)}
                        </code>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 text-gray-400 hover:text-white"
                          onClick={() => handleCopyAddress(custodialWallet.address)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-2">
                  <Button 
                    variant="outline" 
                    className="border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
                  >
                    Deposit
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
                  >
                    Withdraw
                  </Button>
                </div>
              </div>
            )}

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <p className="text-xs text-yellow-400">
                <strong>Tip:</strong> Add funds to your custodial wallet to enable AI-powered transactions without signing each time.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="user" className="space-y-4">
            {!userWallet?.isConnected ? (
              <Card className="bg-[#1f1f1f] border-[#2f2f2f]">
                <CardHeader>
                  <CardTitle className="text-white text-base">Connect Your Wallet</CardTitle>
                  <CardDescription className="text-gray-400">
                    Connect your existing Starknet wallet to sign transactions directly.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline"
                    className="w-full justify-start gap-3 border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
                    onClick={() => {/* Connect ArgentX */}}
                  >
                    <div className="w-6 h-6 bg-[#ff6b35] rounded flex items-center justify-center text-xs font-bold">
                      A
                    </div>
                    Argent X
                  </Button>
                  <Button 
                    variant="outline"
                    className="w-full justify-start gap-3 border-[#2f2f2f] bg-transparent text-white hover:bg-[#2f2f2f]"
                    onClick={() => {/* Connect Braavos */}}
                  >
                    <div className="w-6 h-6 bg-[#3b82f6] rounded flex items-center justify-center text-xs font-bold">
                      B
                    </div>
                    Braavos
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                <Card className="bg-[#1f1f1f] border-[#2f2f2f]">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                        Connected
                      </Badge>
                      <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white h-6">
                        <RefreshCw className="h-3 w-3 mr-1" />
                        Refresh
                      </Button>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-gray-400 mb-1">Balance</div>
                      <div className="text-3xl font-bold text-white mb-4">
                        0 STRK
                      </div>
                      <div className="flex items-center justify-center gap-2 text-sm">
                        <code className="bg-[#2f2f2f] px-2 py-1 rounded text-gray-300">
                          {formatAddress(userWallet.address || "0x0")}
                        </code>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 text-gray-400 hover:text-white"
                          onClick={() => handleCopyAddress(userWallet.address)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6 text-gray-400 hover:text-white"
                          onClick={() => window.open(`https://sepolia.starkscan.co/contract/${userWallet.address}`, '_blank')}
                        >
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button 
                  variant="outline" 
                  className="w-full border-red-500/50 text-red-400 hover:bg-red-500/10"
                  onClick={() => {/* Disconnect */}}
                >
                  Disconnect Wallet
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <Separator className="my-4 bg-[#2f2f2f]" />

        {/* Recent Transactions */}
        <div>
          <h3 className="text-sm font-medium text-white mb-3">Recent Transactions</h3>
          <div className="space-y-2">
            <div className="text-center text-sm text-gray-500 py-4">
              No transactions yet
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
