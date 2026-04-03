import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const require = createRequire(import.meta.url);
const Database = require("better-sqlite3");

const db = new Database("portfolio.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    role TEXT,
    description TEXT,
    bio TEXT,
    email TEXT,
    github TEXT,
    linkedin TEXT
  );

  CREATE TABLE IF NOT EXISTS experience (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    company TEXT,
    period TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    category TEXT,
    level INTEGER
  );

  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    link TEXT,
    image TEXT
  );
`);

// Seed data if empty
const profileCount = db.prepare("SELECT count(*) as count FROM profile").get().count;
if (profileCount === 0) {
  db.prepare(`
    INSERT INTO profile (name, role, description, bio, email, github)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    "Shane",
    "Pelajar SMA Swasta",
    "Digital Explorer & Gaming Enthusiast",
    "Halo! Saya Shane, seorang pelajar SMA yang memiliki antusiasme tinggi dalam dunia digital. Saya sangat suka mengeksplorasi teknologi baru dan menghabiskan waktu luang saya dengan bermain game yang mengasah kreativitas dan strategi.",
    "shane@example.com",
    "https://github.com/shane"
  );

  db.prepare(`
    INSERT INTO experience (title, company, period, description)
    VALUES (?, ?, ?, ?)
  `).run(
    "Ketua Klub Gaming",
    "Sekolah Menengah Atas",
    "2024 - Sekarang",
    "Mengelola komunitas gaming sekolah dan menyelenggarakan turnamen antar kelas."
  );

  const skills = [
    ["React", "Frontend", 80],
    ["TypeScript", "Frontend", 75],
    ["Tailwind CSS", "Design", 90],
    ["SQLite", "Backend", 70],
    ["Digital Art", "Creative", 65],
    ["Game Strategy", "Gaming", 95]
  ];
  const insertSkill = db.prepare("INSERT INTO skills (name, category, level) VALUES (?, ?, ?)");
  skills.forEach(skill => insertSkill.run(...skill));

  const projects = [
    ["Personal Portfolio", "Website portfolio pribadi yang dibangun dengan React dan SQLite.", "#", "https://picsum.photos/seed/portfolio/600/400"],
    ["Game Strategy Guide", "Blog sederhana berisi panduan strategi untuk game favorit.", "#", "https://picsum.photos/seed/game/600/400"],
    ["Digital Art Gallery", "Koleksi karya seni digital yang dibuat selama waktu luang.", "#", "https://picsum.photos/seed/art/600/400"]
  ];
  const insertProject = db.prepare("INSERT INTO projects (title, description, link, image) VALUES (?, ?, ?, ?)");
  projects.forEach(project => insertProject.run(...project));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/profile", (req, res) => {
    const profile = db.prepare("SELECT * FROM profile LIMIT 1").get();
    res.json(profile);
  });

  app.get("/api/experience", (req, res) => {
    const experience = db.prepare("SELECT * FROM experience").all();
    res.json(experience);
  });

  app.get("/api/skills", (req, res) => {
    const skills = db.prepare("SELECT * FROM skills").all();
    res.json(skills);
  });

  app.get("/api/projects", (req, res) => {
    const projects = db.prepare("SELECT * FROM projects").all();
    res.json(projects);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
