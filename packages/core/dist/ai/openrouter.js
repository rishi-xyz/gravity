"use strict";
// OpenRouter AI Client for Gravity
// Supports multiple AI models through OpenRouter API
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MODELS = exports.OpenRouterClient = void 0;
const openai_1 = __importDefault(require("openai"));
class OpenRouterClient {
    client;
    defaultModel;
    constructor(apiKey, defaultModel) {
        this.client = new openai_1.default({
            baseURL: "https://openrouter.ai/api/v1",
            apiKey: apiKey,
            defaultHeaders: {
                "HTTP-Referer": process.env.APP_URL || "https://gravity.app",
                "X-Title": "Gravity AI Assistant",
            },
        });
        this.defaultModel = defaultModel || "anthropic/claude-3.5-sonnet";
    }
    async chatCompletion(messages, options = {}) {
        const { model = this.defaultModel, temperature = 0.7, maxTokens = 4096, topP = 1, } = options;
        try {
            const completion = await this.client.chat.completions.create({
                model,
                messages: messages,
                temperature,
                max_tokens: maxTokens,
                top_p: topP,
            });
            return completion.choices[0]?.message?.content || "";
        }
        catch (error) {
            console.error("[OpenRouter] Chat completion error:", error);
            throw new Error(`AI request failed: ${error.message}`);
        }
    }
    async chatCompletionWithTools(messages, tools, options = {}) {
        const { model = this.defaultModel, temperature = 0.7, maxTokens = 4096, } = options;
        try {
            const completion = await this.client.chat.completions.create({
                model,
                messages: messages,
                temperature,
                max_tokens: maxTokens,
                tools: tools.map((tool) => ({
                    type: "function",
                    function: {
                        name: tool.name,
                        description: tool.description,
                        parameters: tool.parameters,
                    },
                })),
                tool_choice: "auto",
            });
            const message = completion.choices[0]?.message;
            const content = message?.content || "";
            const toolCalls = message?.tool_calls?.map((call) => ({
                name: call.function.name,
                arguments: JSON.parse(call.function.arguments),
            }));
            return { content, toolCalls };
        }
        catch (error) {
            console.error("[OpenRouter] Chat completion with tools error:", error);
            throw new Error(`AI request failed: ${error.message}`);
        }
    }
    async streamChatCompletion(messages, onChunk, options = {}) {
        const { model = this.defaultModel, temperature = 0.7, maxTokens = 4096, } = options;
        try {
            const stream = await this.client.chat.completions.create({
                model,
                messages: messages,
                temperature,
                max_tokens: maxTokens,
                stream: true,
            });
            for await (const chunk of stream) {
                const content = chunk.choices[0]?.delta?.content;
                if (content) {
                    onChunk(content);
                }
            }
        }
        catch (error) {
            console.error("[OpenRouter] Stream error:", error);
            throw new Error(`AI stream failed: ${error.message}`);
        }
    }
    setDefaultModel(model) {
        this.defaultModel = model;
    }
    getDefaultModel() {
        return this.defaultModel;
    }
}
exports.OpenRouterClient = OpenRouterClient;
// Predefined model options
exports.MODELS = {
    CLAUDE_SONNET: "anthropic/claude-3.5-sonnet",
    CLAUDE_OPUS: "anthropic/claude-3-opus",
    GPT4O: "openai/gpt-4o",
    GPT4O_MINI: "openai/gpt-4o-mini",
    LLAMA_3_3_70B: "meta-llama/llama-3.3-70b-instruct",
    DEEPSEEK_CHAT: "deepseek/deepseek-chat",
    GEMINI_FLASH: "google/gemini-flash-1.5",
    QWEN_2_5_72B: "qwen/qwen-2.5-72b-instruct",
};
//# sourceMappingURL=openrouter.js.map