import { createClaudeReply } from "../src/claude.js";
import { handleChat } from "../src/handler.js";

/** Fonction serverless Vercel : POST /api/chat */
export async function POST(request: Request): Promise<Response> {
  return handleChat(request, {
    appToken: process.env.APP_TOKEN ?? "",
    getReply: createClaudeReply(process.env.ANTHROPIC_API_KEY ?? ""),
  });
}
