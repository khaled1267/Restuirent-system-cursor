require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

// --- Config ---
const PORT = process.env.PORT || 4000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/restaurant";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// --- Collection names ---
const COLLECTIONS = {
  menu: "menu",
  tables: "tables",
  orders: "orders",
  reservations: "reservations",
  bills: "bills",
};

// --- MongoDB ---
let client;
let db;

async function connectDb() {
  if (!process.env.MONGODB_URI && !MONGODB_URI) {
    console.error("MONGODB_URI is not set");
    process.exit(1);
  }

  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db();
    await db.command({ ping: 1 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
}

function getDb() {
  if (!db) {
    throw new Error("Database not connected");
  }
  return db;
}

function getCollection(name) {
  const key = COLLECTIONS[name];
  if (!key) {
    throw new Error(`Unknown collection: ${name}`);
  }
  return getDb().collection(key);
}

// --- Express ---
const app = express();

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// --- Health ---
app.get("/api/health", async (req, res) => {
  try {
    await getDb().command({ ping: 1 });
    res.json({ ok: true });
  } catch (err) {
    res.status(503).json({ ok: false, error: "Database unavailable" });
  }
});

// --- 404 ---
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

// --- Error handler ---
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal server error",
  });
});

async function shutdown() {
  if (client) {
    await client.close();
    console.log("MongoDB connection closed");
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

async function start() {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start();

module.exports = { app, getDb, getCollection, COLLECTIONS };
