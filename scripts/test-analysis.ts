import { analyzeCall } from "../lib/analysis";
import { prisma } from "../lib/prisma";
const dotenv = require("dotenv");

// Load environment variables manually since Next.js isn't running this
dotenv.config({ path: ".env.local" });

async function runTest() {
    console.log("=== Starting Local Analysis Test ===");

    if (!process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY === "REPLACE_ME") {
        console.warn("⚠️ ANTHROPIC_API_KEY is not set or still REPLACE_ME.");
        console.warn("Please set a real Anthropic API key in .env.local to test the Claude pipeline.");
        process.exit(0);
    }

    // 1. Create a dummy user and call in the database so Prisma constraints pass
    console.log("Setting up dummy database records...");
    const dummyUser = await prisma.user.upsert({
        where: { clerk_id: "test_clerk_id_123" },
        update: {},
        create: {
            clerk_id: "test_clerk_id_123",
            phone_number: "+15550000000",
            target_language: "Spanish",
            proficiency: "Beginner",
        }
    });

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

    // 2. Trigger the analysis
    console.log("Triggering Claude Analysis -> (Expect ~5-15 seconds depending on Anthropic)");
    try {
        await analyzeCall(dummyCall.id, dummyCall.transcript || "", "Spanish", "Beginner");

        // 3. Fetch and print the results
        const result = await prisma.callAnalysis.findUnique({
            where: { call_id: dummyCall.id }
        });

        console.log("\n✅ Analysis Complete! Raw DB Insert:");
        // Using util.inspect or JSON stringify to see all nested objects
        console.log(JSON.stringify(result, null, 2));

        const words = await prisma.wordList.findMany({
            where: { user_id: dummyUser.id }
        });

        console.log("\n📚 Extracted Vocabulary DB Insert:");
        console.log(JSON.stringify(words, null, 2));

    } catch (err) {
        console.error("❌ Test failed:", err);
    } finally {
        // Cleanup dummy data
        console.log("\nCleaning up dummy test records...");
        await prisma.call.delete({ where: { id: dummyCall.id } });
        // Don't necessarily need to delete the user or word list, but good practice for a clean test DB
        console.log("Done.");
        process.exit(0);
    }
}

runTest();
