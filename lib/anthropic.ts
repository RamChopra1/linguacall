import Anthropic from "@anthropic-ai/sdk";

// Initialize Anthropic client
export const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || "REPLACE_ME",
});
