import db from "@/lib/db";
import { json, withErrorHandler } from "@/lib/apiHandler";

async function handleGET() {
  const messages = await db
    .collection("chats")
    .find({})
    .sort({ _id: -1 })
    .toArray();

  return json({ messages });
}

export const GET = withErrorHandler(handleGET);
