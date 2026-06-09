import db from "@/lib/db";

export async function GET() {
  try {

    const messages = await db.collection("chats").find({}).toArray();

    return Response.json({ messages });
  } catch (e) {
    return Response.json({ message: e.message });
  }
}
