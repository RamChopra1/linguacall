import Retell from "retell-sdk";
import { prisma } from "./prisma";

// 1. Configured Retell client
export const retellClient = new Retell({
    apiKey: process.env.RETELL_API_KEY || "key_REPLACE_ME",
});

// 2. Map language to correct agent ID
export function getAgentId(language: string): string {
    const lang = language.toLowerCase();
    switch (lang) {
        case "french":
            return process.env.RETELL_FRENCH_AGENT_ID || "agent_REPLACE_ME";
        case "spanish":
            return process.env.RETELL_SPANISH_AGENT_ID || "agent_REPLACE_ME";
        case "mandarin":
            return process.env.RETELL_MANDARIN_AGENT_ID || "agent_REPLACE_ME";
        case "portuguese":
            return process.env.RETELL_PORTUGUESE_AGENT_ID || "agent_REPLACE_ME";
        case "japanese":
            return process.env.RETELL_JAPANESE_AGENT_ID || "agent_REPLACE_ME";
        case "german":
            return process.env.RETELL_GERMAN_AGENT_ID || "agent_REPLACE_ME";
        default:
            return process.env.RETELL_ENGLISH_AGENT_ID || "agent_REPLACE_ME";
    }
}

// 3. Initiate the call via Retell and log to database
export async function initiateCall(
    userId: string,
    phoneNumber: string,
    language: string
): Promise<string> {
    try {
        const agentId = getAgentId(language);

        // Call Retell API
        const phoneCallResponse = await retellClient.call.createPhoneCall({
            from_number: process.env.TWILIO_FROM_NUMBER || "+1REPLACE_ME",
            to_number: phoneNumber,
            override_agent_id: agentId,
            retell_llm_dynamic_variables: {
                user_id: userId,
                user_name: "Student", // Could fetch from DB if available
                language_level: "Beginner", // Ideally fetch this from DB
            },
        });

        const retellCallId = phoneCallResponse.call_id;

        // Create row in our calls table
        await prisma.call.create({
            data: {
                user_id: userId,
                retell_call_id: retellCallId,
                status: "scheduled",
            },
        });

        return retellCallId;
    } catch (error) {
        console.error("[initiateCall] Error creating call:", error);
        throw error;
    }
}
