import type { ModelInfo } from "../model.js"

// https://hai.hcloud.ltd/docs
export type HaiModelId =
	| "kimi-k3"
	| "kimi-k2.6"
	| "gemma-4-31b-it"
	| "qwen3.6-35b-a3b"
	| "qwen3.6-35b-a3b-uncensored"
	| "deepseek-v4-flash"

export const haiDefaultModelId: HaiModelId = "kimi-k2.6"

// Prices are USD per 1M tokens (public JPY / 250)
export const haiModels = {
	"kimi-k3": {
		maxTokens: 65536,
		contextWindow: 1048576,
		supportsImages: true,
		supportsPromptCache: false,
		supportsReasoningEffort: true,
		inputPrice: 3.0,
		outputPrice: 15.0,
		description: "Long-context general model with 1M context.",
	},
	"kimi-k2.6": {
		maxTokens: 65536,
		contextWindow: 262144,
		supportsImages: true,
		supportsPromptCache: false,
		supportsReasoningEffort: true,
		inputPrice: 0.82,
		outputPrice: 3.66,
		description: "General-purpose model with optional reasoning.",
	},
	"gemma-4-31b-it": {
		maxTokens: 16384,
		contextWindow: 262144,
		supportsImages: true,
		supportsPromptCache: false,
		inputPrice: 0.24,
		outputPrice: 0.58,
		description: "Low-cost multimodal model with video input.",
	},
	"qwen3.6-35b-a3b": {
		maxTokens: 32768,
		contextWindow: 262144,
		supportsImages: true,
		supportsPromptCache: false,
		supportsReasoningEffort: true,
		inputPrice: 0.18,
		outputPrice: 1.24,
		description: "Lightweight MoE for agentic coding and video input.",
	},
	"qwen3.6-35b-a3b-uncensored": {
		maxTokens: 16384,
		contextWindow: 65536,
		supportsImages: true,
		supportsPromptCache: false,
		supportsReasoningEffort: true,
		inputPrice: 0.24,
		outputPrice: 1.6,
		description: "Uncensored 35B/3B MoE variant.",
	},
	"deepseek-v4-flash": {
		maxTokens: 65536,
		contextWindow: 1048576,
		supportsImages: false,
		supportsPromptCache: false,
		supportsReasoningEffort: true,
		inputPrice: 0.14,
		outputPrice: 0.28,
		description: "Fast low-cost model for high-volume workloads.",
	},
} as const satisfies Record<string, ModelInfo>
