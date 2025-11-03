import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

import authRoutes from "./routes/auth";
import userRoutes from "./routes/user";
import dashboardRoutes from "./routes/dashboard";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

// Middleware
app.use(cors());
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.send("TaskFlow Pro API is running");
});

// Route’ları bağla
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/dashboard", dashboardRoutes);

// DB test fonksiyonu
async function testDB() {
  const users = await prisma.user.findMany();
  console.log("Users:", users);
}

// Server’ı başlat ve DB test fonksiyonunu çalıştır
const PORT = process.env.PORT || 5001;
app.listen(PORT, async () => {
  console.log(`Server started on port ${PORT}`);
  await testDB();
});
