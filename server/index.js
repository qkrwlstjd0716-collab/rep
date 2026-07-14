import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/meta", (req, res) => {
  const productGroups = db.prepare("SELECT DISTINCT product_group FROM lots ORDER BY product_group").all().map((r) => r.product_group);
  const categories = db.prepare("SELECT DISTINCT category FROM lots ORDER BY category").all().map((r) => r.category);
  const processWarehouses = db.prepare("SELECT DISTINCT process_warehouse FROM lots ORDER BY process_warehouse").all().map((r) => r.process_warehouse);
  res.json({ productGroups, categories, processWarehouses });
});

app.get("/api/lots", (req, res) => {
  const {
    warehouse_type,
    product_group,
    category,
    process_warehouse,
    item_code,
    item_name,
    lot_number,
  } = req.query;

  const clauses = [];
  const params = {};

  if (warehouse_type) {
    clauses.push("warehouse_type = @warehouse_type");
    params.warehouse_type = warehouse_type;
  }
  if (product_group) {
    clauses.push("product_group = @product_group");
    params.product_group = product_group;
  }
  if (category) {
    clauses.push("category = @category");
    params.category = category;
  }
  if (process_warehouse) {
    clauses.push("process_warehouse = @process_warehouse");
    params.process_warehouse = process_warehouse;
  }
  if (item_code) {
    clauses.push("item_code LIKE @item_code");
    params.item_code = `%${item_code}%`;
  }
  if (item_name) {
    clauses.push("item_name LIKE @item_name");
    params.item_name = `%${item_name}%`;
  }
  if (lot_number) {
    clauses.push("lot_number LIKE @lot_number");
    params.lot_number = `%${lot_number}%`;
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db.prepare(`SELECT * FROM lots ${where} ORDER BY updated_at DESC`).all(params);
  res.json(rows);
});

app.post("/api/lots", (req, res) => {
  const {
    warehouse_type,
    product_group,
    category,
    process_warehouse,
    item_code,
    item_name,
    lot_number,
    quantity,
    unit,
  } = req.body;

  if (!product_group || !category || !process_warehouse || !item_code || !item_name || !lot_number) {
    return res.status(400).json({ error: "필수 항목이 누락되었습니다." });
  }

  const stmt = db.prepare(`
    INSERT INTO lots (warehouse_type, product_group, category, process_warehouse, item_code, item_name, lot_number, quantity, unit)
    VALUES (@warehouse_type, @product_group, @category, @process_warehouse, @item_code, @item_name, @lot_number, @quantity, @unit)
  `);

  const info = stmt.run({
    warehouse_type: warehouse_type || "재고",
    product_group,
    category,
    process_warehouse,
    item_code,
    item_name,
    lot_number,
    quantity: Number(quantity) || 0,
    unit: unit || "EA",
  });

  const created = db.prepare("SELECT * FROM lots WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(created);
});

app.delete("/api/lots/:id", (req, res) => {
  db.prepare("DELETE FROM lots WHERE id = ?").run(req.params.id);
  res.status(204).end();
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`I-SENS MES server listening on http://localhost:${PORT}`);
});
