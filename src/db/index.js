// Sets up a connection "pool" to PostgreSQL.
// A pool reuses a few open connections instead of opening a new one for every query.

require("dotenv").config();        // load the values from your .env file
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;             // lets other files use this connection