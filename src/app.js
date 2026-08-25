const express = require("express");
const depreciationRoutes = require("./routes/depreciation.routes");

const app = express();

app.use(express.json());
app.use("/", depreciationRoutes);

module.exports = app;
