  import jwt from "jsonwebtoken";
  import { JWT_SECRET } from "../config/config.js";

  export async function authMiddleware(req, res, next) {
    try {
      const token = req.cookies.token;
      if (!token) {
        return res.status(400).json({ error: "Invalid or missing token" });
      }

      const decoded = jwt.verify(token, JWT_SECRET);

      req.userId = decoded._id;
      req.role = decoded.role;

      next();
    } catch (error) {
      res.clearCookie("token");
      res.status(401).json({ error: "Invalid token. Please Login Again" });
    }
  }
