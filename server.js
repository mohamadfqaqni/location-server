const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const app = express();
app.use(bodyParser.json());

app.post("/save-location", (req, res) => {
  const { latitude, longitude } = req.body;
  fs.appendFileSync("locations.txt", `${latitude},${longitude}\n`);
  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("سرور فعال است");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("سرور روی پورت فعال شد");
});