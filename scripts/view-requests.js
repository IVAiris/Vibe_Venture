const fs = require("fs");
const path = require("path");
const sqlite3 = require("sqlite3");

const DB_PATH = path.join(process.cwd(), "data", "vibe-venture.db");

function main() {
  if (!fs.existsSync(DB_PATH)) {
    console.log(
      "База данных не найдена (ещё не было ни одной заявки)."
    );
    return;
  }

  const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
      console.log(`Не удалось открыть базу данных: ${err.message}`);
      return;
    }

    db.all(
      `SELECT id, founder_name, contact, project_name, stage,
              problem_description, created_at
       FROM applications
       ORDER BY id ASC`,
      (queryErr, rows) => {
        db.close();

        if (queryErr) {
          console.log(`Не удалось прочитать заявки: ${queryErr.message}`);
          return;
        }

        if (!rows || rows.length === 0) {
          console.log("Заявок в базе нет.");
          return;
        }

        rows.forEach((row, index) => {
          console.log(
            `${index + 1}. ${row.founder_name} | ${row.contact} | ${row.project_name} | ${row.stage} | ${row.problem_description} | ${row.created_at}`
          );
        });
      }
    );
  });
}

main();
