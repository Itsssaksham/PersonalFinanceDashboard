const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

// Connect to MongoDB. Order of preference:
//   1. The MONGO_URI you provide (local mongod, Atlas, etc.)
//   2. An automatic in-process MongoDB (mongodb-memory-server) so the app runs
//      with zero database setup. Data persists to backend/.mongo-data.
//
// Set USE_MEMORY_DB=true to always use the embedded database.
const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  const forceMemory = String(process.env.USE_MEMORY_DB).toLowerCase() === "true";

  if (uri && !forceMemory) {
    try {
      await mongoose.connect(uri, {
        dbName: "finance_dashboard",
        serverSelectionTimeoutMS: 3000,
      });
      console.log("✓ MongoDB connected:", redact(uri));
      return { mode: "external" };
    } catch (err) {
      console.warn(
        `⚠ Could not reach MongoDB at ${redact(uri)} (${err.message}).`
      );
      console.warn("→ Falling back to the embedded database.");
    }
  }

  return startMemoryDB();
};

const startMemoryDB = async () => {
  let MongoMemoryServer;
  try {
    ({ MongoMemoryServer } = require("mongodb-memory-server"));
  } catch (e) {
    console.error(
      "✗ No database available. Either start MongoDB / set MONGO_URI, or run:\n" +
        "    npm install mongodb-memory-server --save-dev"
    );
    process.exit(1);
  }

  const dbPath = path.join(__dirname, "..", ".mongo-data");
  fs.mkdirSync(dbPath, { recursive: true });

  console.log("… Starting embedded MongoDB (first run downloads the engine)…");
  const mongod = await MongoMemoryServer.create({
    instance: {
      dbName: "finance_dashboard",
      dbPath,
      storageEngine: "wiredTiger",
    },
  });

  await mongoose.connect(mongod.getUri(), { dbName: "finance_dashboard" });
  console.log("✓ Embedded MongoDB running (data persists in backend/.mongo-data)");

  // Keep a handle so the process can shut it down cleanly.
  const stop = async () => {
    await mongoose.disconnect().catch(() => {});
    await mongod.stop().catch(() => {});
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);

  return { mode: "memory", mongod };
};

const redact = (uri) => uri.replace(/\/\/([^:@]+):([^@]+)@/, "//$1:****@");

module.exports = connectDB;
