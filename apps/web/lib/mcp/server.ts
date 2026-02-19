// MCP Server setup for Gravity
// This file initializes the Model Context Protocol server for AI-to-blockchain interactions

export interface MCPTool {
  name: string
  description: string
  parameters: {
    type: "object"
    properties: Record<string, any>
    required?: string[]
  }
  handler: (params: any, context: MCPContext) => Promise<any>
}

export interface MCPContext {
  userId: string
  walletAddress?: string
  walletType?: "custodial" | "user"
}

class MCPServer {
  private tools: Map<string, MCPTool> = new Map()

  registerTool(tool: MCPTool) {
    this.tools.set(tool.name, tool)
    console.log(`MCP Tool registered: ${tool.name}`)
  }

  async executeTool(name: string, params: any, context: MCPContext) {
    const tool = this.tools.get(name)
    if (!tool) {
      throw new Error(`Tool ${name} not found`)
    }

    try {
      console.log(`Executing MCP tool: ${name}`, params)
      const result = await tool.handler(params, context)
      return {
        success: true,
        data: result,
      }
    } catch (error: any) {
      console.error(`MCP tool ${name} failed:`, error)
      return {
        success: false,
        error: error.message,
      }
    }
  }

  getToolDefinitions() {
    return Array.from(this.tools.values()).map((tool) => ({
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters,
    }))
  }
}

export const mcpServer = new MCPServer()
