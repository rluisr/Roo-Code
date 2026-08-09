// npx vitest run src/api/providers/__tests__/hai.spec.ts
import { OpenAI } from "openai"
import { HaiHandler } from "../hai"

vi.mock("openai", () => {
	const mockCreate = vi.fn()
	return {
		OpenAI: vi.fn().mockImplementation(() => ({
			chat: { completions: { create: mockCreate } },
		})),
	}
})

describe("HaiHandler", () => {
	let handler: HaiHandler

	beforeEach(() => {
		vi.clearAllMocks()
		handler = new HaiHandler({ haiApiKey: "test-hai-api-key" })
	})

	it("initializes with HAI base URL", () => {
		new HaiHandler({ haiApiKey: "test-hai-api-key" })
		expect(OpenAI).toHaveBeenCalledWith(expect.objectContaining({ baseURL: "https://hai-api.hcloud.ltd/v1" }))
	})

	it("uses the provided API key", () => {
		const haiApiKey = "test-hai-api-key"
		new HaiHandler({ haiApiKey })
		expect(OpenAI).toHaveBeenCalledWith(expect.objectContaining({ apiKey: haiApiKey }))
	})

	it("returns default model", () => {
		const model = handler.getModel()
		expect(model.id).toBe("kimi-k2.6")
		expect(model.info.contextWindow).toBe(262144)
	})
})
