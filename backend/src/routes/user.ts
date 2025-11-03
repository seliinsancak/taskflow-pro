import { Router, Request, Response } from "express";
import { authenticateJWT } from "../middleware/auth";
import { authorizeRoles } from "../middleware/role";

const router = Router();

router.get("/profile", authenticateJWT, (req: Request, res: Response) => {
  return res.json({
    message: "Profile route ✅",
    user: req.user,
  });
});

router.get(
  "/admin",
  authenticateJWT,
  authorizeRoles("admin"),
  (req: Request, res: Response) => {
    return res.json({
      message: "Admin route ✅",
      user: req.user,
    });
  }
);

export default router;
