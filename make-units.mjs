import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { fileURLToPath } from "url";

const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.resolve(here, "../package.json"));
const XLSX = require("xlsx");

const html = fs.readFileSync(path.join(here, "index.html"), "utf8");
const m = html.match(/var RAW = (\[[\s\S]*?\]);/);
if (!m) throw new Error("RAW not found");
const RAW = JSON.parse(m[1]);

const header = ["Mã căn", "Block", "Tầng", "Vị trí", "Số tiền đã đóng", "Ghi chú"];
const rows = [header].concat(
  RAW.map((r) => [r[2], r[0], r[1], r[3], r[4], r[5] || ""])
);

const ws = XLSX.utils.aoa_to_sheet(rows);
ws["!cols"] = [
  { wch: 14 },
  { wch: 8 },
  { wch: 8 },
  { wch: 8 },
  { wch: 18 },
  { wch: 24 },
];
ws["!views"] = [{ state: "frozen", ySplit: 1 }];
for (let i = 2; i <= rows.length; i++) {
  const cell = ws["E" + i];
  if (cell) cell.z = "#,##0";
}

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Thu tien");
const xlsxPath = path.join(here, "Thu-tien-can-ho.xlsx");
XLSX.writeFile(wb, xlsxPath);

const csv = rows
  .map((r) =>
    r
      .map((v) => {
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      })
      .join(",")
  )
  .join("\n");
fs.writeFileSync(path.join(here, "data.csv"), "﻿" + csv, "utf8");
console.log("UNITS", RAW.length);
console.log("XLSX", xlsxPath);
