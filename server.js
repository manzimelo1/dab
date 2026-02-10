require("dotenv").config();
const express = require("express");
const app = express();

app.use(express.json());
app.use("/api", require("./routes/auth.routes"));

app.listen(3000, () =>
  console.log("Server running on port 3000")
);
console.log(require("./routes/auth.routes"));
