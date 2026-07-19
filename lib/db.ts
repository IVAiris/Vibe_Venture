import fs from "fs";
import path from "path";
import sqlite3 from "sqlite3";
import type { ApplicationInput } from "@/lib/validation";

const DB_PATH = path.join(process.cwd(), "data", "vibe-venture.db");

let db: sqlite3.Database | null = null;
let ready: Promise<void> | null = null;

function getDb(): sqlite3.Database {
  if (!db) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    db = new sqlite3.Database(DB_PATH);
  }
  return db;
}

function init(): Promise<void> {
  if (!ready) {
    ready = new Promise((resolve, reject) => {
      getDb().run(
        `CREATE TABLE IF NOT EXISTS applications (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          founder_name TEXT NOT NULL,
          contact TEXT NOT NULL,
          project_name TEXT NOT NULL,
          stage TEXT NOT NULL,
          problem_description TEXT NOT NULL,
          demo_link TEXT,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`,
        (err) => (err ? reject(err) : resolve())
      );
    });
  }
  return ready;
}

export async function saveApplication(data: ApplicationInput): Promise<void> {
  await init();

  await new Promise<void>((resolve, reject) => {
    getDb().run(
      `INSERT INTO applications
        (founder_name, contact, project_name, stage, problem_description, demo_link)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.founderName,
        data.contact,
        data.projectName,
        data.stage,
        data.problemDescription,
        data.demoLink || null,
      ],
      (err) => (err ? reject(err) : resolve())
    );
  });
}
