import express from "express";
import path from "path";
import mysql from "mysql2";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "../public")));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});


db.connect((err) => {
  if (err) {
    console.error("MySQL connection failed ❌");
    return;
  }
  console.log("MySQL connected ✅");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  console.log("Form data received:", req.body);
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql =
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err) => {
    if (err) {
      console.error("DB error ❌", err);
      return res.status(500).json({ message: "DB error" });
    }

    res.json({ message: "Message saved ✅" });
  });
});

app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});