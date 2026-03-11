import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { initiateLanguageCalls } from "@/inngest/functions/initiateCall";

export const { GET, POST, PUT } = serve({
    client: inngest,
    functions: [
        initiateLanguageCalls,
    ],
});
