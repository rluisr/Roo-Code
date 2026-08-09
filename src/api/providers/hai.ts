import { type HaiModelId, haiDefaultModelId, haiModels } from "@roo-code/types"

import type { ApiHandlerOptions } from "../../shared/api"

import { BaseOpenAiCompatibleProvider } from "./base-openai-compatible-provider"

export class HaiHandler extends BaseOpenAiCompatibleProvider<HaiModelId> {
	constructor(options: ApiHandlerOptions) {
		super({
			...options,
			providerName: "HAI",
			baseURL: "https://hai-api.hcloud.ltd/v1",
			apiKey: options.haiApiKey,
			defaultProviderModelId: haiDefaultModelId,
			providerModels: haiModels,
			defaultTemperature: 0.7,
		})
	}
}
