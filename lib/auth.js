import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

const client =
  globalThis._hemoraMongo ??
  new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    maxPoolSize: 5,
  });
globalThis._hemoraMongo = client;

await client.connect().catch((error) => {
  console.error("MongoDB connect failed:", error.message);
});

const db = client.db("blood-donation");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "donor", input: false },
      status: { type: "string", defaultValue: "active", input: false },
      bloodGroup: { type: "string", required: true },
      district: { type: "string", required: true },
      upazila: { type: "string", required: true },
    },
  },
  plugins: [jwt()],
});
