import Database from "better-sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, "mes.db"));

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS lots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    warehouse_type TEXT NOT NULL DEFAULT '재고',
    product_group TEXT NOT NULL,
    category TEXT NOT NULL,
    process_warehouse TEXT NOT NULL,
    item_code TEXT NOT NULL,
    item_name TEXT NOT NULL,
    lot_number TEXT NOT NULL,
    quantity REAL NOT NULL DEFAULT 0,
    unit TEXT NOT NULL DEFAULT 'EA',
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

const seedCount = db.prepare("SELECT COUNT(*) AS c FROM lots").get().c;

if (seedCount === 0) {
  const insert = db.prepare(`
    INSERT INTO lots (warehouse_type, product_group, category, process_warehouse, item_code, item_name, lot_number, quantity, unit)
    VALUES (@warehouse_type, @product_group, @category, @process_warehouse, @item_code, @item_name, @lot_number, @quantity, @unit)
  `);

  const seed = [
    { warehouse_type: "재고", product_group: "혈당스트립", category: "원부자재", process_warehouse: "제1공정", item_code: "SC-00040", item_name: "스트립 롤", lot_number: "EE3251101", quantity: 12000, unit: "EA" },
    { warehouse_type: "재고", product_group: "혈당스트립", category: "반제품", process_warehouse: "제2공정", item_code: "SC-00041", item_name: "스트립 커팅품", lot_number: "EE3251102", quantity: 8600, unit: "EA" },
    { warehouse_type: "재고", product_group: "케톤스트립", category: "원부자재", process_warehouse: "제1공정", item_code: "SC-00120", item_name: "전극 필름", lot_number: "EK3251201", quantity: 5400, unit: "EA" },
    { warehouse_type: "완제품창고", product_group: "혈당스트립", category: "완제품", process_warehouse: "완제품창고A", item_code: "FG-00040", item_name: "혈당스트립 50매입", lot_number: "FE3251301", quantity: 2200, unit: "BOX" },
    { warehouse_type: "완제품창고", product_group: "케톤스트립", category: "완제품", process_warehouse: "완제품창고B", item_code: "FG-00120", item_name: "케톤스트립 25매입", lot_number: "FK3251302", quantity: 960, unit: "BOX" },
  ];

  const insertMany = db.transaction((rows) => {
    for (const row of rows) insert.run(row);
  });
  insertMany(seed);
}

export default db;
