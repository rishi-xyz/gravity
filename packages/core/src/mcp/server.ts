// MCP Server setup for Gravity
// Model Context Protocol for AI-to-blockchain interactions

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
  metadata?: Record<string, any>
}

export interface ToolExecutionResult {
  success: boolean
  data?: any
  error?: string
}

export class MCPServer {
  private tools: Map<string, MCPTool> = new Map()

  registerTool(tool: MCPTool): void {
    this.tools.set(tool.name, tool)
    console.log(`[MCP] Tool registered: ${tool.name}`)
  }

  async executeTool(
    name: string,
    params: any,
    context: MCPContext
  ): Promise<ToolExecutionResult> {
    const tool = this.tools.get(name)
    if (!tool) {
      return {
        success: false,
        error: `Tool ${name} not found`,
      }
    }

    try {
      console.log(`[MCP] Executing tool: ${name}`, params)
      const result = await tool.handler(params, context)
      return {
        success: true,
        data: result,
      }
    } catch (error: any) {
      console.error(`[MCP] Tool ${name} failed:`, error)
      return {
        success: false,
        error: error.message || String(error),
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

  getToolNames(): string[] {
    return Array.from(this.tools.keys())
  }

  hasTool(name: string): boolean {
    return this.tools.has(name)
  }
}

// Singleton instance
export const mcpServer = new MCPServer()

// Factory function for creating isolated MCP servers
export function createMCPServer(): MCPServer {
  return new MCPServer()
}
