const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const apiRouter = require("./api/routes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.use("/api", apiRouter);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  return res.status(statusCode).json({ message });
});

module.exports = app;
