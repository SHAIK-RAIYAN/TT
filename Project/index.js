import cors from "cors";
import { config } from "dotenv";
import express from "express";
import connectDB from "./src/models/db/db.js";
import indexRouter from "./src/routes/index.js";

config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(
  cors({
    credentials: true,
  }),
);

app.use("/", indexRouter);

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Home" });
});

app.listen(PORT, async () => {
  await connectDB();
  console.log("Server Started");
});
