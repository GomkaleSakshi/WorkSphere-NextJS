const express = require("express");
const employeeRoutes = require("./routes/employeeRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "WorkSphere Employee API is running"
  });
});

app.use("/api/employees", employeeRoutes);

app.use(errorHandler);

module.exports = app;