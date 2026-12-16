import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

export interface AuthClaims {
  sub: string;
  schoolId: string;
  role: string;
}

function secret(): string {
  const s = process.env.JWT_SECRET;
  if (!s || s.length < 32) throw new Error("JWT_SECRET must be set (32+ chars)");
  return s;
}

export function signToken(claims: AuthClaims): string {
  return jwt.sign(claims, secret(), { algorithm: "HS256", expiresIn: "1h" });
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const [scheme, token] = (req.header("authorization") ?? "").split(" ");
  if (scheme !== "Bearer" || !token) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  try {
    const payload = jwt.verify(token, secret(), { algorithms: ["HS256"] }) as jwt.JwtPayload;
    if (typeof payload.schoolId !== "string") throw new Error("bad claims");
    res.locals.auth = { userId: payload.sub, schoolId: payload.schoolId, role: payload.role };
    next();
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
}
