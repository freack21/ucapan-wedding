const {
  ensureFileSync,
  readJsonSync,
  writeJSON,
  writeJSONSync,
} = require("fs-extra");
const path = require("path");

const DB_PATH = path.resolve(__dirname, "database.json");

exports.readDB = () => {
  try {
    ensureFileSync(DB_PATH);

    return readJsonSync(DB_PATH) || {};
  } catch (error) {}
  return {};
};

exports.getUcapan = (id) => {
  const data = this.readDB();

  return data[id] || [];
};

exports.writeDB = (data) => {
  try {
    writeJSONSync(DB_PATH, data);
  } catch (error) {}
};

exports.addUcapan = (id, data) => {
  try {
    const all_data = this.readDB();

    all_data[id] = all_data[id] || [];
    all_data[id].push(data);

    this.writeDB(all_data);
  } catch (error) {}
};
