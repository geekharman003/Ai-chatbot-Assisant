import generateText from "@/services/geminiService";
import db from "@/lib/db";
import { json, withErrorHandler } from "@/lib/apiHandler";

async function handlePOST(request) {
  const body = await request.json();

  if (!body?.query) {
    return json({ error: "Missing query" }, 400);
  }

  const response = await generateText(body.query);
  await db.collection("chats").insertOne({
    question: body.query,
    answer: response,
  });

  return json({ response });
}

export const POST = withErrorHandler(handlePOST);
