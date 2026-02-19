export interface Message {
    role: "system" | "user" | "assistant";
    content: string;
}
export interface ChatCompletionOptions {
    model?: string;
    temperature?: number;
    maxTokens?: number;
    topP?: number;
    stream?: boolean;
}
export interface ToolDefinition {
    name: string;
    description: string;
    parameters: {
        type: "object";
        properties: Record<string, any>;
        required?: string[];
    };
}
export declare class OpenRouterClient {
    private client;
    private defaultModel;
    constructor(apiKey: string, defaultModel?: string);
    chatCompletion(messages: Message[], options?: ChatCompletionOptions): Promise<string>;
    chatCompletionWithTools(messages: Message[], tools: ToolDefinition[], options?: ChatCompletionOptions): Promise<{
        content: string;
        toolCalls?: Array<{
            name: string;
            arguments: any;
        }>;
    }>;
    streamChatCompletion(messages: Message[], onChunk: (chunk: string) => void, options?: ChatCompletionOptions): Promise<void>;
    setDefaultModel(model: string): void;
    getDefaultModel(): string;
}
export declare const MODELS: {
    readonly CLAUDE_SONNET: "anthropic/claude-3.5-sonnet";
    readonly CLAUDE_OPUS: "anthropic/claude-3-opus";
    readonly GPT4O: "openai/gpt-4o";
    readonly GPT4O_MINI: "openai/gpt-4o-mini";
    readonly LLAMA_3_3_70B: "meta-llama/llama-3.3-70b-instruct";
    readonly DEEPSEEK_CHAT: "deepseek/deepseek-chat";
    readonly GEMINI_FLASH: "google/gemini-flash-1.5";
    readonly QWEN_2_5_72B: "qwen/qwen-2.5-72b-instruct";
};
export type ModelId = typeof MODELS[keyof typeof MODELS];
//# sourceMappingURL=openrouter.d.ts.map