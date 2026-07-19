const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3");

const DB_PATH = path.join(process.cwd(), "data", "vibe-venture.db");
const EXPORTS_DIR = path.join(process.cwd(), "exports");

const COLUMNS = [
  "id",
  "founder_name",
  "contact",
  "project_name",
  "stage",
  "problem_description",
  "demo_link",
  "created_at",
];

function csvEscape(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function rowsToCsv(rows) {
  const header = COLUMNS.join(",");
  const lines = rows.map((row) =>
    COLUMNS.map((col) => csvEscape(row[col])).join(",")
  );
  return [header, ...lines].join("\n") + "\n";
}

function writeExport(rows) {
  fs.mkdirSync(EXPORTS_DIR, { recursive: true });

  const today = new Date().toISOString().slice(0, 10);
  const filePath = path.join(EXPORTS_DIR, `applications-${today}.csv`);

  fs.writeFileSync(filePath, rowsToCsv(rows), "utf8");

  console.log(
    `Готово: выгружено заявок — ${rows.length}. Файл: ${filePath}`
  );
}

function main() {
  if (!fs.existsSync(DB_PATH)) {
    console.log(
      "База данных не найдена (ещё не было ни одной заявки). CSV не создан."
    );
    return;
  }

  const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
      console.log(
        `Не удалось открыть базу данных: ${err.message}. CSV не создан.`
      );
      return;
    }

    db.all(
      `SELECT id, founder_name, contact, project_name, stage,
              problem_description, demo_link, created_at
       FROM applications
       ORDER BY id ASC`,
      (queryErr, rows) => {
        db.close();

        if (queryErr) {
          console.log(
            `Не удалось прочитать заявки: ${queryErr.message}. CSV не создан.`
          );
          return;
        }

        if (!rows || rows.length === 0) {
          console.log("Заявок в базе нет. CSV не создан.");
          return;
        }

        writeExport(rows);
      }
    );
  });
}

main();
