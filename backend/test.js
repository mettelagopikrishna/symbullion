const db = require("./db");

console.log("DB QUERY:", typeof db.query);

db.query(
  "SELECT * FROM users LIMIT 1",
  (err, rows) => {
    console.log("ERR:", err);
    console.log("ROWS:", rows);
    process.exit();
  }
);
