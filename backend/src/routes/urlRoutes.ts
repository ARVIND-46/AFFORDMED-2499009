import express, { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// In-memory storage for demo
const urlMap: { [key: string]: string } = {};

router.post("/shorten", (req: Request, res: Response) => {
  const { originalUrl } = req.body;
  if (!originalUrl) {
    return res.status(400).json({ error: "originalUrl is required" });
  }
  const shortId = uuidv4().slice(0, 8);
  urlMap[shortId] = originalUrl;
  res.json({ shortUrl: `http://localhost:5000/api/${shortId}` });
});

router.get("/:shortId", (req: Request, res: Response) => {
  const { shortId } = req.params;
  const originalUrl = urlMap[shortId];
  if (originalUrl) {
    res.redirect(originalUrl);
  } else {
    res.status(404).json({ error: "URL not found" });
  }
});

export default router;
