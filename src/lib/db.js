import { MongoClient } from "mongodb";

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  throw new Error("Missing MONGO_URI");
}

const client = await new MongoClient(MONGO_URI).connect();

const db = client.db("AiAssistant");

export default db;
