import express from "express";
import cors from "cors";
import pkg from "./generated/prisma/index.js";
const { PrismaClient } = pkg;
const app = express();

const FRONT_ORIGINS = (
  process.env.FRONT_ORIGINS || "http://localhost:5173,http://localhost:5137"
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (FRONT_ORIGINS.includes("*") || FRONT_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
};

app.use(cors(corsOptions));
const prisma = new PrismaClient();
app.use(express.json());

app.get("/api/users", async (_, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.post("/api/users", async (req, res) => {
  const user = await prisma.user.create({ data: req.body });
  res.json(user);
});

app.listen(4000, () => console.log("API ready on 4000"));
