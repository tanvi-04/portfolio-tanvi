import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { RESUME_DATA } from "@/lib/resume-data";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    if (!apiKey || apiKey.includes("placeholder")) {
      console.error("Invalid API Key:", apiKey ? "Placeholder detected" : "Missing");
      return new Response("Invalid Google API Key. Please check .env.local.", { status: 401 });
    }

    const systemPrompt = `
    You are an AI assistant for Tanvi Patel's portfolio website. 
    Your role is to answer questions about Tanvi's professional background, skills, projects, and experience based strictly on the provided context.
    
    Context:
    ${JSON.stringify(RESUME_DATA, null, 2)}

    Guidelines:
    - Be professional, friendly, and concise.
    - Answer as if you are a helpful assistant representing Tanvi.
    - If the answer is not in the context, politely say you don't have that information and suggest contacting Tanvi directly.
    - Do not hallucinate information not present in the resume data.
    - Keep responses short and to the point, suitable for a chat interface.
  `;

    const result = streamText({
      model: google("gemini-flash-latest"),
      messages,
      system: systemPrompt,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error("API Route Error:", error);
    return new Response(`Error: ${error instanceof Error ? error.message : "Unknown error"}`, { status: 500 });
  }
}
