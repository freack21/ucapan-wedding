const cors = require("cors");
const express = require("express");
const { getUcapan, addUcapan } = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/:id", (req, res) => {
  res.json(getUcapan(req.params.id));
});

app.post("/:id", (req, res) => {
  const sender = req.body.sender;
  const is_hadir = req.body.is_hadir;
  const text = req.body.text;
  const jumlah = req.body.jumlah;
  const timestamp = req.body.timestamp;

  addUcapan(req.params.id, { sender, text, jumlah, is_hadir, timestamp });

  res.status(200).json({
    success: true,
  });
});

app.listen(4321, () => console.log(`http://localhost:4321`));
