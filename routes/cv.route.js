import express from "express";
import multer from "multer";
import path from "path";
import { createCV } from "../controllers/cv.controller.js";
import { getCVTemplates } from "../controllers/cvTemplate.controller.js";

const router = express.Router();

// ✅ Multer config — saves photo to /uploads folder temporarily
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder must exist — controller creates it
  },
  filename: (req, file, cb) => {
    // unique name: photo_timestamp.ext
    const ext = path.extname(file.originalname);
    cb(null, `photo_${Date.now()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 5MB
  fileFilter: (req, file, cb) => {
    // only allow images
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

// ✅ upload.any() — accepts any field name for the photo
router.post("/create", upload.any(), createCV);
router.get("/templates", getCVTemplates);

export default router;