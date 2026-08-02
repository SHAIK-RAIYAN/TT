import express from "express";

import { connectDB } from "./models/index.js";
import baseRouter from "./routes/index.js";

const app = express();

connectDB();

app.use(express.json());
app.use("/", baseRouter);

app.get("/", (req, res) => {
  res.send("You are in the base route");
});

app.listen(3000);
