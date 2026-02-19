"use strict";
// MCP Server setup for Gravity
// Model Context Protocol for AI-to-blockchain interactions
Object.defineProperty(exports, "__esModule", { value: true });
exports.mcpServer = exports.MCPServer = void 0;
exports.createMCPServer = createMCPServer;
class MCPServer {
    tools = new Map();
    registerTool(tool) {
        this.tools.set(tool.name, tool);
        console.log(`[MCP] Tool registered: ${tool.name}`);
    }
    async executeTool(name, params, context) {
        const tool = this.tools.get(name);
        if (!tool) {
            return {
                success: false,
                error: `Tool ${name} not found`,
            };
        }
        try {
            console.log(`[MCP] Executing tool: ${name}`, params);
            const result = await tool.handler(params, context);
            return {
                success: true,
                data: result,
            };
        }
        catch (error) {
            console.error(`[MCP] Tool ${name} failed:`, error);
            return {
                success: false,
                error: error.message || String(error),
            };
        }
    }
    getToolDefinitions() {
        return Array.from(this.tools.values()).map((tool) => ({
            name: tool.name,
            description: tool.description,
            parameters: tool.parameters,
        }));
    }
    getToolNames() {
        return Array.from(this.tools.keys());
    }
    hasTool(name) {
        return this.tools.has(name);
    }
}
exports.MCPServer = MCPServer;
// Singleton instance
exports.mcpServer = new MCPServer();
// Factory function for creating isolated MCP servers
function createMCPServer() {
    return new MCPServer();
}
//# sourceMappingURL=server.js.map