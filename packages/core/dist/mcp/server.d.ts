export interface MCPTool {
    name: string;
    description: string;
    parameters: {
        type: "object";
        properties: Record<string, any>;
        required?: string[];
    };
    handler: (params: any, context: MCPContext) => Promise<any>;
}
export interface MCPContext {
    userId: string;
    walletAddress?: string;
    walletType?: "custodial" | "user";
    metadata?: Record<string, any>;
}
export interface ToolExecutionResult {
    success: boolean;
    data?: any;
    error?: string;
}
export declare class MCPServer {
    private tools;
    registerTool(tool: MCPTool): void;
    executeTool(name: string, params: any, context: MCPContext): Promise<ToolExecutionResult>;
    getToolDefinitions(): {
        name: string;
        description: string;
        parameters: {
            type: "object";
            properties: Record<string, any>;
            required?: string[];
        };
    }[];
    getToolNames(): string[];
    hasTool(name: string): boolean;
}
export declare const mcpServer: MCPServer;
export declare function createMCPServer(): MCPServer;
//# sourceMappingURL=server.d.ts.map