import fs from "fs";

export const getSales = (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/sales.json", "utf-8"));
  res.json(data);
};