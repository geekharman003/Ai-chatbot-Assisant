import generateText from "@/services/geminiService";
import db from "@/lib/db";

export async function POST(request) {
  const body = await request.json();

  try {
    const response = await generateText(body.query);

    // retrning the response
    db.collection("chats").insertOne({
      question: body.query,
      answer: response,
    });
    return Response.json({ response });
  } catch (e) {
    return Response.json({ message: e.message });
  }
}
