import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Image, MessageSquare } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      {/* Navigation */}
      <nav className="border-b border-[#2f2f2f] bg-[#0d0d0d]/80 backdrop-blur-sm fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#10a37f] rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-white">G</span>
              </div>
              <span className="text-xl font-semibold text-white">Gravity</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="text-gray-300 hover:text-white">
                  Sign in
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-[#10a37f] hover:bg-[#0d8c6d] text-white">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Chat with AI on{" "}
            <span className="text-[#10a37f]">Starknet</span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Gravity combines the power of AI with Starknet blockchain. Mint NFTs, 
            make transactions, and explore Web3 through natural conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="bg-[#10a37f] hover:bg-[#0d8c6d] text-white px-8">
                Start Chatting
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="https://starknet.io" target="_blank">
              <Button size="lg" variant="outline" className="border-[#2f2f2f] text-white hover:bg-[#2f2f2f] px-8">
                Learn about Starknet
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#171717]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-[#0d0d0d] rounded-2xl border border-[#2f2f2f]">
              <div className="w-12 h-12 bg-[#10a37f]/20 rounded-xl flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-[#10a37f]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">AI Chat</h3>
              <p className="text-gray-400">
                Natural language conversations powered by GPT-4
              </p>
            </div>

            <div className="p-6 bg-[#0d0d0d] rounded-2xl border border-[#2f2f2f]">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                <Image className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">NFT Minting</h3>
              <p className="text-gray-400">
                Create and mint NFTs directly from chat
              </p>
            </div>

            <div className="p-6 bg-[#0d0d0d] rounded-2xl border border-[#2f2f2f]">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Transactions</h3>
              <p className="text-gray-400">
                Send tokens and interact with contracts via AI
              </p>
            </div>

            <div className="p-6 bg-[#0d0d0d] rounded-2xl border border-[#2f2f2f]">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Dual Wallets</h3>
              <p className="text-gray-400">
                Custodial or user-controlled wallet options
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#10a37f] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Connect</h3>
              <p className="text-gray-400">
                Sign up and connect your Starknet wallet or use our custodial solution
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#10a37f] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Chat</h3>
              <p className="text-gray-400">
                Ask Gravity to mint NFTs, check balances, or make transactions
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#10a37f] rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Confirm</h3>
              <p className="text-gray-400">
                Review and confirm transactions with a single click
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2f2f2f] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#10a37f] rounded flex items-center justify-center">
              <span className="text-xs font-bold text-white">G</span>
            </div>
            <span className="text-gray-400">Powered by Starknet</span>
          </div>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-white">Privacy</Link>
            <Link href="#" className="hover:text-white">Terms</Link>
            <Link href="#" className="hover:text-white">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
