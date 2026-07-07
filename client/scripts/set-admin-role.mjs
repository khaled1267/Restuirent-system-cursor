/**
 * Promote a signed-up user to a staff role.
 * Usage: node scripts/set-admin-role.mjs user@example.com admin
 */
import { MongoClient } from "mongodb";

const email = process.argv[2];
const role = process.argv[3] || "admin";
const allowed = ["admin", "manager", "waiter", "kitchen"];

if (!email) {
  console.error("Usage: node scripts/set-admin-role.mjs <email> [role]");
  process.exit(1);
}

if (!allowed.includes(role)) {
  console.error(`Role must be one of: ${allowed.join(", ")}`);
  process.exit(1);
}

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/restaurant";

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db();
  const result = await db.collection("user").updateOne(
    { email },
    { $set: { role } }
  );

  if (result.matchedCount === 0) {
    console.error(`No user found with email: ${email}`);
    process.exit(1);
  }

  console.log(`Updated ${email} to role "${role}". Sign out and sign in again.`);
} catch (err) {
  console.error("Failed to update role:", err.message);
  process.exit(1);
} finally {
  await client.close();
}
