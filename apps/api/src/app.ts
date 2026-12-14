import express from "express";
import helmet from "helmet";
import cors from "cors";
import { z } from "zod";
import { pool, withSchool } from "./db";

const schoolIdSchema = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/ready", async (_req, res) => {
    try {
      await pool.query("SELECT 1");
      res.json({ status: "ready" });
    } catch {
      res.status(503).json({ status: "not ready" });
    }
  });

  // TEMPORARY: the school comes from a header until login (JWT) exists.
  // Anyone can set this header, so it is NOT secure yet.
  app.get("/students", async (req, res) => {
    const parsed = schoolIdSchema.safeParse(req.header("x-school-id"));
    if (!parsed.success) {
      res.status(400).json({ error: "invalid school id" });
      return;
    }
    try {
      const students = await withSchool(parsed.data, async (q) => {
        const result = await q("SELECT id, name, class_name FROM students ORDER BY name");
        return result.rows;
      });
      res.json({ students });
    } catch {
      res.status(500).json({ error: "internal error" });
    }
  });

  return app;
}
