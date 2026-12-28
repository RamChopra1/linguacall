import Retell from "retell-sdk";
import { normalizePhone } from "./phone";
import { prisma } from "./prisma";

// Type wrapper to safely pass override_agent_config without using 'any'
type BaseCallParams = Parameters<typeof retellClient.call.createPhoneCall>[0];
interface ExtendedCallParams extends Omit<BaseCallParams, "override_agent_id"> {
    override_agent_id: string;
    override_agent_config?: {
        response_engine?: { type: string };
        begin_message?: string;
        voice_speed?: number;
        voice_temperature?: number;
        responsiveness?: number;
        interruption_sensitivity?: number;
        enable_backchannel?: boolean;
        backchannel_frequency?: number;
        backchannel_words?: string[];
        ambient_sound?: string;
        ambient_sound_volume?: number;
        end_call_after_silence_ms?: number;
        max_call_duration_ms?: number;
        voicemail_detection_timeout_ms?: number;
    };
}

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
    language: string,
    accent: string,
    proficiency: string,
    userName: string
): Promise<string> {
    try {
        const toNumber = normalizePhone(phoneNumber);
        if (!toNumber) {
            throw new Error("Phone number must include the country code, like +14165550123");
        }

        const agentId = getAgentId(language);

        // Determine backchannel words
        let backchannel_words = [
            "I see", "Right", "That's interesting", 
            "Mm-hmm", "Yes", "Exactly", "Of course"
        ];
        
        const langLower = language.toLowerCase();
        const accentLower = accent.toLowerCase();

        if (langLower === "french") {
            if (accentLower === "quebec" || accentLower === "québec") {
                backchannel_words = [
                    "Ah ouin", "C'est ça", "Ben oui", 
                    "Tsé", "Correct", "Effectivement", "Ah ben"
                ];
            } else {
                // Default to Paris French
                backchannel_words = [
                    "Ah oui", "Je vois", "C'est intéressant", 
                    "Mmm", "Oui oui", "D'accord", "Exactement"
                ];
            }
        }

        // Determine begin message
        let begin_message = `Hey ${userName}! This is James from LinguaCall. How are you doing today?`;
        
        if (langLower === "french") {
            if (accentLower === "quebec" || accentLower === "québec") {
                begin_message = `Allo ${userName}! C'est Alexandre de LinguaCall. Comment ça va aujourd'hui?`;
            } else {
                begin_message = `Bonjour ${userName}! C'est Claire de LinguaCall. Comment tu vas aujourd'hui?`;
            }
        } else if (langLower === "english") {
            if (accentLower === "british") {
                begin_message = `Cheers ${userName}! This is James from LinguaCall. How are you getting on today?`;
            } else if (accentLower === "australian") {
                begin_message = `G'day ${userName}! This is James from LinguaCall. How's it going today?`;
            } else {
                begin_message = `Hey ${userName}! This is James from LinguaCall. How are you doing today?`;
            }
        }

        // Call Retell API
        const callParams: ExtendedCallParams = {
            from_number: process.env.TWILIO_FROM_NUMBER || "+1REPLACE_ME",
            to_number: toNumber,
            override_agent_id: agentId,
            retell_llm_dynamic_variables: {
                user_name: userName,
                user_language: language,
                user_proficiency: proficiency,
                user_accent: accent,
            },
            override_agent_config: {
                response_engine: {
                    type: "retell-llm"
                },
                begin_message: begin_message,
                voice_speed: 0.85,
                voice_temperature: 0.7,
                responsiveness: 0.9,
                interruption_sensitivity: 0.7,
                enable_backchannel: true,
                backchannel_frequency: 0.7,
                backchannel_words: backchannel_words,
                ambient_sound: "coffee-shop-quiet",
                ambient_sound_volume: 0.1,
                end_call_after_silence_ms: 30000,
                max_call_duration_ms: 1800000,
                voicemail_detection_timeout_ms: 30000,
            }
        };

        const phoneCallResponse = await retellClient.call.createPhoneCall(
            callParams as BaseCallParams
        );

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
        console.error("[initiateCall]", error);
        throw error;
    }
}
