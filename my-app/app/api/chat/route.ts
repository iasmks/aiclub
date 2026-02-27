import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // ERROR FIX: convertToModelMessages ke aage 'await' lagana zaroori hai
        const modelMessages = await convertToModelMessages(messages);

        const result = await streamText({
            model: google("gemini-2.0-flash"),
            messages: modelMessages,
        });

        return result.toTextStreamResponse();;
    } catch (error: any) {
        console.error("Chat Error:", error);
        return new Response(error.message, { status: 500 });
    }
}