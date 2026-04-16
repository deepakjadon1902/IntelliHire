import express from "express";
import multer from "multer";
import { updateProfile, register, login, logout, downloadUserResume, downloadMyResume, startGoogleAuth, googleAuthCallback, getMe, toggleSavedJob, getSavedJobs } from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/me").get(isAuthenticated, getMe);
router.route("/auth/google").get(startGoogleAuth);
router.route("/auth/google/callback").get(googleAuthCallback);
router.route("/profile/update").post(
  isAuthenticated,
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "profilePhoto", maxCount: 1 },
  ]),
  updateProfile
);
router.route("/saved-jobs").get(isAuthenticated, getSavedJobs);
router.route("/saved-jobs/:jobId").post(isAuthenticated, toggleSavedJob);
router.route("/resume/:fileId").get(isAuthenticated, downloadUserResume);
router.route("/resume/me").get(isAuthenticated, downloadMyResume);

export default router;
