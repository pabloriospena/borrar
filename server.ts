import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API endpoint for AI Assistant
  app.post("/api/ask-ai", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Se requiere un mensaje" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction: "Eres el asistente virtual experto de Pablo Ríos, un Ingeniero de Sistemas y Arquitecto Cloud Senior con más de 8 años de experiencia en sistemas distribuidos, microservicios, Kubernetes, AWS, Go, Python, TypeScript y ciberseguridad. Respondes con rigor técnico, profesionalismo y concisión a reclutadores, CTOs y clientes sobre su experiencia, arquitectura de proyectos y disponibilidad. Responde siempre en español."
        }
      });

      res.json({ text: response.text || "Lo siento, no pude procesar tu solicitud en este momento." });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "Error interno del servidor de IA" });
    }
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
