import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  const ai = process.env.GEMINI_API_KEY
    ? new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } },
      })
    : null;

  app.post("/api/chat", async (req, res) => {
    const query = typeof req.body?.query === "string" ? req.body.query.trim() : "";
    const lang = req.body?.lang === "kn" ? "kn" : "en";
    const ctx = typeof req.body?.context === "string" ? req.body.context : "";

    if (!query) {
      res.status(400).json({ error: "Query is required" });
      return;
    }

    if (!ai) {
      res.status(503).json({ error: "Gemini API key unavailable" });
      return;
    }

    try {
      const systemInstruction = `You are Financial Bot, a friendly beginner-oriented personal finance assistant. Reply strictly in ${
        lang === "kn" ? "Kannada script only" : "plain English"
      }. Keep answers concise and actionable. ${ctx}`.trim();

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: query,
        system_instruction: systemInstruction,
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({ error: "Empty response from AI" });
        return;
      }

      res.json({ text: replyText, mode: "LIVE GEMINI AI" });
    } catch (error) {
      console.error("Gemini interaction error:", error);
      res.status(502).json({ error: "Failed to generate AI response" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
