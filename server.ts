import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("ethiopia_portal.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    section TEXT NOT NULL,
    user_name TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS publications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    pdf_url TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed some initial publications if empty
const pubCount = db.prepare("SELECT COUNT(*) as count FROM publications").get() as { count: number };
if (pubCount.count === 0) {
  const insert = db.prepare("INSERT INTO publications (title, author, category, description, pdf_url) VALUES (?, ?, ?, ?, ?)");
  insert.run("Ethiopia 2030: Economic Outlook", "Strategic Research Institute", "Economics", "A comprehensive study on the 10-year development plan.", "https://www.afdb.org/sites/default/files/documents/publications/afdb_ethiopia_country_strategy_paper_2023-2027.pdf");
  insert.run("Diplomatic Relations in the Horn of Africa", "Ministry of Foreign Affairs", "Diplomacy", "Analysis of regional stability and cooperation.", "https://mfa.gov.et/wp-content/uploads/2023/01/Foreign-Policy-Document.pdf");
  insert.run("Digital Transformation Strategy", "MInT Ethiopia", "Society", "The roadmap for Ethiopia's digital economy.", "https://mint.gov.et/wp-content/uploads/2020/06/Digital-Ethiopia-2025-Strategy.pdf");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/comments/:section", (req, res) => {
    const { section } = req.params;
    const comments = db.prepare("SELECT * FROM comments WHERE section = ? ORDER BY created_at DESC").all(section);
    res.json(comments);
  });

  app.post("/api/comments", (req, res) => {
    const { section, user_name, content } = req.body;
    if (!section || !user_name || !content) {
      return res.status(400).json({ error: "Missing fields" });
    }
    const info = db.prepare("INSERT INTO comments (section, user_name, content) VALUES (?, ?, ?)").run(section, user_name, content);
    res.json({ id: info.lastInsertRowid });
  });

  app.get("/api/publications", (req, res) => {
    const pubs = db.prepare("SELECT * FROM publications ORDER BY created_at DESC").all();
    res.json(pubs);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
