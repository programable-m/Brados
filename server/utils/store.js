/**
 * Drivus — lightweight JSON file data store.
 *
 * Why not MongoDB by default: this project ships as a static-friendly
 * frontend with a small companion API, and the sandbox this was built in
 * has no outbound network access to provision or test a real database
 * connection. A file-backed store keeps the API fully real (server-side
 * validation, availability checks, price calculation) and runnable with
 * nothing but `npm install`.
 *
 * To move to MongoDB later: replace the functions below with Mongoose
 * model calls (Car.find(), Booking.create(), etc.) — every controller in
 * this project only calls store.read()/store.write(), so the swap is
 * isolated to this one file. Schemas are documented in /server/data/*.json.
 */

const fs = require("fs/promises");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");

function fileFor(collection) {
  return path.join(DATA_DIR, `${collection}.json`);
}

async function read(collection) {
  const raw = await fs.readFile(fileFor(collection), "utf-8");
  return JSON.parse(raw);
}

let writeQueue = Promise.resolve();

async function write(collection, data) {
  // Serialize writes per-process to avoid lost updates when two requests
  // race to update the same JSON file.
  writeQueue = writeQueue.then(() =>
    fs.writeFile(fileFor(collection), JSON.stringify(data, null, 2) + "\n", "utf-8")
  );
  return writeQueue;
}

module.exports = { read, write };
