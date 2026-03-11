import { anthropic } from "./anthropic";
import { prisma } from "./prisma";
import { Prisma } from "@prisma/client";
import { ClaudeAnalysisResult } from "@/types/analysis";

export async function analyzeCall(
    callId: string,
    transcript: string,
    language: string,
    proficiency: string
): Promise<void> {
    try {
        console.log(`[Analysis] Starting analysis for call: ${callId}`);

        // 1. Call Claude API securely
        const response = await anthropic.messages.create({
            model: "claude-3-5-haiku-20241022", 
            max_tokens: 1500,
            temperature: 0.2, // Low temp for structured JSON output
            system: `You are an expert language coach analyzing a student's conversation practice session. Be encouraging but honest.\nAlways respond with valid JSON only. No markdown, no explanation.`,
            messages: [
                {
                    role: "user",
                    content: `Analyze this ${language} language practice conversation.\nStudent proficiency level: ${proficiency}\n\nTRANSCRIPT:\n${transcript}\n\nReturn a JSON object with EXACTLY this structure:\n{\n  "overall_score": number (0-100),\n  "pronunciation_score": number (0-100),\n  "vocabulary_score": number (0-100),\n  "fluency_score": number (0-100),\n  "corrections": [\n    {\n      "wrong": "what the student said incorrectly",\n      "correct": "the correct form",\n      "explanation": "brief explanation why"\n    }\n  ],\n  "new_words": [\n    {\n      "word": "word in target language",\n      "definition": "definition in English",\n      "example": "example sentence"\n    }\n  ],\n  "ai_feedback": "2-3 encouraging sentences with specific advice"\n}\n\nProvide up to 5 corrections and up to 5 new words.\nBase scores on actual performance in the transcript.`
                }
            ]
        });

        // 2. Extract and Parse the JSON response
        const content = response.content[0];
        if (content.type !== "text") {
            throw new Error("Expected text response from Anthropic");
        }
        let textResponse = content.text.trim();

        // Sometimes Claude ignores the "No Markdown" prompt
        if (textResponse.startsWith("```json")) {
            textResponse = textResponse.replace(/^```json\n?/, "");
        }
        if (textResponse.startsWith("```")) {
            textResponse = textResponse.replace(/^```\n?/, "");
        }
        if (textResponse.endsWith("```")) {
            textResponse = textResponse.replace(/\n?```$/, "");
        }
        textResponse = textResponse.trim();

        let parsedResult: ClaudeAnalysisResult;
        try {
            parsedResult = JSON.parse(textResponse);
        } catch {
            console.error("[Analysis] Failed to parse Claude JSON response. Raw string:");
            console.error("--- RAW START ---");
            console.error(textResponse);
            console.error("--- RAW END ---");
            throw new Error("Invalid JSON from Claude");
        }

        // 3. Save to call_analyses table via Prisma
        await prisma.callAnalysis.create({
            data: {
                call_id: callId,
                overall_score: parsedResult.overall_score,
                pronunciation_score: parsedResult.pronunciation_score,
                vocabulary_score: parsedResult.vocabulary_score,
                fluency_score: parsedResult.fluency_score,
                corrections: parsedResult.corrections as unknown as Prisma.InputJsonValue,
                new_words: parsedResult.new_words as unknown as Prisma.InputJsonValue,
                ai_feedback: parsedResult.ai_feedback,
            }
        });

        // 4. Save new words to word_list table
        // We need the user_id for this, fetch it from the Call table
        const callParent = await prisma.call.findUnique({
            where: { id: callId },
            select: { user_id: true }
        });

        if (callParent && callParent.user_id) {
            for (const newWord of parsedResult.new_words) {
                // Check if word already exists for this user
                const existingWord = await prisma.wordList.findFirst({
                    where: {
                        user_id: callParent.user_id,
                        word: newWord.word
                    }
                });

                if (existingWord) {
                    await prisma.wordList.update({
                        where: { id: existingWord.id },
                        data: {
                            times_missed: { increment: 1 },
                            last_seen_at: new Date()
                        }
                    });
                } else {
                    await prisma.wordList.create({
                        data: {
                            user_id: callParent.user_id,
                            word: newWord.word,
                            translation: newWord.definition, // Mapped definition -> translation per schema
                            example: newWord.example,
                            last_seen_at: new Date()
                        }
                    });
                }
            }
        }

        console.log(`[Analysis] Complete for call: ${callId}`);

    } catch (error) {
        console.error("[analyzeCall]", error);
        throw error; // Re-throw so caller knows it failed
    }
}
