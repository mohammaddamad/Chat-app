import express from "express"
import { checkAuth, login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import {protectRoute} from "../middleware/auth.middleware.js"

// اینجا روت های مربوط به احراز هویت را تعریف می کنیم

const router = express.Router();

router.post("/signup",signup);
router.post("/login", login);
router.post("/logout", logout);
// اگر کسی بخواد پروفایل خود را اپدیت کنه اول مطمن میشیم یوزر هستش
router.put("/update-profile",protectRoute,updateProfile)
// این روت برای چک کردن اینکه یوزر لاگین هست یا نه 
router.get("/check",protectRoute,checkAuth)

export default router;