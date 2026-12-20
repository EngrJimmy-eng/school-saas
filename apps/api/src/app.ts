import express from "express";
import helmet from "helmet";
import cors from "cors";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { pool, withSchool, findUserByEmail } from "./db";
import { requireAuth, signToken } from "./auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(200),
});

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
    } catch (err) { console.error(JSON.stringify({ msg: "error", error: String(err) }));
      res.status(503).json({ status: "not ready" });
    }
  });

  app.post("/auth/login", async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "invalid request" });
      return;
    }
    try {
      const user = await findUserByEmail(parsed.data.email);
      const ok = user ? await bcrypt.compare(parsed.data.password, user.password_hash) : false;
      if (!user || !ok) {
        res.status(401).json({ error: "invalid email or password" });
        return;
      }
      const school = await withSchool(user.school_id, async (q) => {
        const result = await q("SELECT id, name FROM schools");
        return result.rows[0];
      });
      const token = signToken({ sub: user.id, schoolId: user.school_id, role: user.role });
      res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role, schoolId: user.school_id },
        school: { id: school.id, name: school.name },
      });
    } catch (err) { console.error(JSON.stringify({ msg: "error", error: String(err) }));
      res.status(500).json({ error: "internal error" });
    }
  });

  // The school comes from the verified token, never from the request.
  app.get("/students", requireAuth, async (_req, res) => {
    try {
      const { schoolId } = res.locals.auth as { schoolId: string };
      const students = await withSchool(schoolId, async (q) => {
        const result = await q("SELECT id, name, class_name FROM students ORDER BY name");
        return result.rows;
      });
      res.json({ students });
    } catch (err) { console.error(JSON.stringify({ msg: "error", error: String(err) }));
      res.status(500).json({ error: "internal error" });
    }
  });

  return app;
}
