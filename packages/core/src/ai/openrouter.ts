// OpenRouter AI Client for Gravity
// Supports multiple AI models through OpenRouter API

import OpenAI from "openai"

export interface Message {
  role: "system" | "user" | "assistant"
  content: string
}

export interface ChatCompletionOptions {
  model?: string
  temperature?: number
  maxTokens?: number
  topP?: number
  stream?: boolean
}

export interface ToolDefinition {
  name: string
  description: string
  parameters: {
    type: "object"
    properties: Record<string, any>
    required?: string[]
  }
}

export class OpenRouterClient {
  private client: OpenAI
  private defaultModel: string

  constructor(apiKey: string, defaultModel?: string) {
    this.client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: apiKey,
      defaultHeaders: {
        "HTTP-Referer": process.env.APP_URL || "https://gravity.app",
        "X-Title": "Gravity AI Assistant",
      },
    })
    this.defaultModel = defaultModel || "anthropic/claude-3.5-sonnet"
  }

  async chatCompletion(
    messages: Message[],
    options: ChatCompletionOptions = {}
  ): Promise<string> {
    const {
      model = this.defaultModel,
      temperature = 0.7,
      maxTokens = 4096,
      topP = 1,
    } = options

    try {
      const completion = await this.client.chat.completions.create({
        model,
        messages: messages as any,
        temperature,
        max_tokens: maxTokens,
        top_p: topP,
      })

      return completion.choices[0]?.message?.content || ""
    } catch (error: any) {
      console.error("[OpenRouter] Chat completion error:", error)
      throw new Error(`AI request failed: ${error.message}`)
    }
  }

  async chatCompletionWithTools(
    messages: Message[],
    tools: ToolDefinition[],
    options: ChatCompletionOptions = {}
  ): Promise<{
    content: string
    toolCalls?: Array<{
      name: string
      arguments: any
    }>
  }> {
    const {
      model = this.defaultModel,
      temperature = 0.7,
      maxTokens = 4096,
    } = options

    try {
      const completion = await this.client.chat.completions.create({
        model,
        messages: messages as any,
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
      })

      const message = completion.choices[0]?.message
      const content = message?.content || ""
      const toolCalls = message?.tool_calls?.map((call: any) => ({
        name: call.function.name,
        arguments: JSON.parse(call.function.arguments),
      }))

      return { content, toolCalls }
    } catch (error: any) {
      console.error("[OpenRouter] Chat completion with tools error:", error)
      throw new Error(`AI request failed: ${error.message}`)
    }
  }

  async streamChatCompletion(
    messages: Message[],
    onChunk: (chunk: string) => void,
    options: ChatCompletionOptions = {}
  ): Promise<void> {
    const {
      model = this.defaultModel,
      temperature = 0.7,
      maxTokens = 4096,
    } = options

    try {
      const stream = await this.client.chat.completions.create({
        model,
        messages: messages as any,
        temperature,
        max_tokens: maxTokens,
        stream: true,
      })

      for await (const chunk of stream as any) {
        const content = chunk.choices[0]?.delta?.content
        if (content) {
          onChunk(content)
        }
      }
    } catch (error: any) {
      console.error("[OpenRouter] Stream error:", error)
      throw new Error(`AI stream failed: ${error.message}`)
    }
  }

  setDefaultModel(model: string): void {
    this.defaultModel = model
  }

  getDefaultModel(): string {
    return this.defaultModel
  }
}

// Predefined model options
export const MODELS = {
  CLAUDE_SONNET: "anthropic/claude-3.5-sonnet",
  CLAUDE_OPUS: "anthropic/claude-3-opus",
  GPT4O: "openai/gpt-4o",
  GPT4O_MINI: "openai/gpt-4o-mini",
  LLAMA_3_3_70B: "meta-llama/llama-3.3-70b-instruct",
  DEEPSEEK_CHAT: "deepseek/deepseek-chat",
  GEMINI_FLASH: "google/gemini-flash-1.5",
  QWEN_2_5_72B: "qwen/qwen-2.5-72b-instruct",
} as const

export type ModelId = typeof MODELS[keyof typeof MODELS]
