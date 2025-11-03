import express from "express";
import { getUsers } from "../controllers/dashboardController";
import { authenticateJWT } from "../middleware/auth"; // JWT koruması

const router = express.Router();

router.get("/users", authenticateJWT, getUsers);

export default router;
