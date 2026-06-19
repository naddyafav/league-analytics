// One-off check that we can actually reach the database.

const pool = require("./index");

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");   // ask Postgres for its current time
    console.log("Connected! Database time is:", result.rows[0].now);
  } catch (err) {
    console.error("Connection failed:", err.message);
  } finally {
    await pool.end();              // close the pool so the script exits cleanly
  }
}

testConnection();