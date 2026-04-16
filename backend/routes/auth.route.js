import express from "express";
import { startGoogleAuth, googleAuthCallback } from "../controllers/user.controller.js";

const router = express.Router();

router.route("/google").get(startGoogleAuth);
router.route("/google/callback").get(googleAuthCallback);

export default router;
