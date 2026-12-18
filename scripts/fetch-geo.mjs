import { writeFileSync } from "node:fs";

const base = "https://raw.githubusercontent.com/nuhil/bangladesh-geocode/master";

async function getRows(path, tableName) {
  const res = await fetch(`${base}/${path}`);
  const json = await res.json();
  return json.find((item) => item.type === "table" && item.name === tableName).data;
}

const districts = (await getRows("districts/districts.json", "districts")).map(
  (d) => ({ id: d.id, name: d.name, bn_name: d.bn_name })
);
const upazilas = (await getRows("upazilas/upazilas.json", "upazilas")).map(
  (u) => ({ id: u.id, district_id: u.district_id, name: u.name, bn_name: u.bn_name })
);

writeFileSync("data/districts.json", JSON.stringify(districts, null, 2));
writeFileSync("data/upazilas.json", JSON.stringify(upazilas, null, 2));
console.log("Districts:", districts.length, "Upazilas:", upazilas.length);
