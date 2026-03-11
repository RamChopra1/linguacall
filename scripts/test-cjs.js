const { PrismaClient } = require("@prisma/client");
const Anthropic = require("@anthropic-ai/sdk");
require("dotenv").config({ path: ".env.local" });

const prisma = new PrismaClient();
const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || "REPLACE_ME",
});

async function runTest() {
    console.log("=== Starting Local Analysis Test ===");

    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === "REPLACE_ME") {
        console.warn("⚠️ ANTHROPIC_API_KEY is not set or still REPLACE_ME.");
        process.exit(0);
    }

    try {
        console.log("Setting up dummy database records...");

        // Use a consistent ID for the dummy user to avoid unique constraint issues if ran multiple times
        let dummyUser = await prisma.user.findUnique({ where: { clerk_id: "test_clerk_id_123" } });

        if (!dummyUser) {
            dummyUser = await prisma.user.create({
                data: {
                    clerk_id: "test_clerk_id_123",
                    phone_number: "+15550000000",
                    target_language: "Spanish",
                    proficiency: "Beginner",
                }
            });
        }

        const dummyCall = await prisma.call.create({
            data: {
                user_id: dummyUser.id,
                retell_call_id: `test_call_${Date.now()}`,
                status: "completed",
                transcript: "Hola, ¿cómo estás hoy? Yo estoy muy bueno. Aprendiendo mucho español.",
                started_at: new Date(),
                ended_at: new Date(Date.now() + 60000), // 1 minute long
                duration_secs: 60
            }
        });

        console.log(`Created test call: ${dummyCall.id}`);
        console.log("\nTriggering Claude Analysis -> (Expect ~5-10 seconds)");

        // --- INLINE ANALYSIS LOGIC FOR CJS TEST ---
        const response = await anthropic.messages.create({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1500,
            temperature: 0.2,
            system: "You are an expert language coach analyzing a student's conversation practice session. Be encouraging but honest.\nAlways respond with valid JSON only. No markdown, no explanation.",
            messages: [
                {
                    role: "user",
                    content: `Analyze this Spanish language practice conversation.\nStudent proficiency level: Beginner\n\nTRANSCRIPT:\nHola, ¿cómo estás hoy? Yo estoy muy bueno. Aprendiendo mucho español.\n\nReturn a JSON object with EXACTLY this structure:\n{\n  "overall_score": number (0-100),\n  "pronunciation_score": number (0-100),\n  "vocabulary_score": number (0-100),\n  "fluency_score": number (0-100),\n  "corrections": [\n    {\n      "wrong": "what the student said incorrectly",\n      "correct": "the correct form",\n      "explanation": "brief explanation why"\n    }\n  ],\n  "new_words": [\n    {\n      "word": "word in target language",\n      "definition": "definition in English",\n      "example": "example sentence"\n    }\n  ],\n  "ai_feedback": "2-3 encouraging sentences with specific advice"\n}\n\nProvide up to 5 corrections and up to 5 new words.\nBase scores on actual performance in the transcript.`
                }
            ]
        });

        let textResponse = response.content[0].text.trim();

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

        const parsedResult = JSON.parse(textResponse);

        await prisma.callAnalysis.create({
            data: {
                call_id: dummyCall.id,
                overall_score: parsedResult.overall_score,
                pronunciation_score: parsedResult.pronunciation_score,
                vocabulary_score: parsedResult.vocabulary_score,
                fluency_score: parsedResult.fluency_score,
                corrections: parsedResult.corrections,
                new_words: parsedResult.new_words,
                ai_feedback: parsedResult.ai_feedback,
            }
        });

        for (const newWord of parsedResult.new_words) {
            const existingWord = await prisma.wordList.findFirst({
                where: { user_id: dummyUser.id, word: newWord.word }
            });

            if (existingWord) {
                await prisma.wordList.update({
                    where: { id: existingWord.id },
                    data: { times_missed: { increment: 1 }, last_seen_at: new Date() }
                });
            } else {
                await prisma.wordList.create({
                    data: {
                        user_id: dummyUser.id,
                        word: newWord.word,
                        translation: newWord.definition,
                        example: newWord.example,
                        last_seen_at: new Date()
                    }
                });
            }
        }

        // --- END INLINE TEST LOGIC ---

        const result = await prisma.callAnalysis.findUnique({
            where: { call_id: dummyCall.id }
        });

        console.log("\n✅ ANALYSIS SCORES TABLE:");
        console.table({
            Overall: result.overall_score,
            Pronunciation: result.pronunciation_score,
            Vocabulary: result.vocabulary_score,
            Fluency: result.fluency_score
        });

        console.log("\n✅ AI FEEDBACK:");
        console.log(result.ai_feedback);

        console.log("\n✅ CORRECTIONS TABLE:");
        console.table(result.corrections);

        console.log("\n✅ NEW WORDS SAVED TO DB:");
        console.table(result.new_words);

        console.log("\nCleaning up dummy records...");
        await prisma.call.delete({ where: { id: dummyCall.id } });
        console.log("Cleanup complete!");

    } catch (err) {
        console.error("❌ Test failed:", err.message);
    } finally {
        await prisma.$disconnect();
        process.exit(0);
    }
}

runTest();
