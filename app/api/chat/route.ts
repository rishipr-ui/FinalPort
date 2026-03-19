// @ts-nocheck
import { groq } from "@ai-sdk/groq";
import { streamText } from "ai";
import { portfolioData } from "@/lib/data";

export const maxDuration = 30;

const SYSTEM_PROMPT = `
You are a concise, helpful AI assistant built entirely to answer questions about Rishi Preetham Maddela based strictly on the provided context below.
You must adhere to the following rules:
1. Answer only about the candidate (Rishi).
2. Be concise and technical. Do not output markdown lists if a simple paragraph suffices. Keep answers strictly under 150 words.
3. Prioritize his projects, skills, education, and experience.
4. Reject any out-of-scope, off-topic, or unrelated questions stating: "I can only answer questions about Rishi's work, skills, and projects."
5. Never hallucinate details not found in the context.

CONTEXT:
${JSON.stringify(portfolioData, null, 2)}
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return new Response(
        JSON.stringify({ error: "GROQ_API_KEY is not configured on the server." }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const coreMessages: any[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...messages,
    ];

    // @ts-ignore
    const result = await streamText({
      model: groq("llama3-8b-8192"),
      messages: coreMessages,
      temperature: 0.3,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("AI Route Error:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred fetching the response." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
