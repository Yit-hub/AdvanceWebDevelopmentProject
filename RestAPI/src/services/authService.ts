import prisma from "../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function login(username: string, password: string) {
  const admin = await prisma.admin.findUnique({ where: { username } });
  if (!admin) return null;

  const valid = await bcrypt.compare(password, admin.passwordHash);
  if (!valid) return null;

  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET not set");

  const token = jwt.sign(
    { adminId: admin.id, username: admin.username },
    secret,
    { expiresIn: "7d" }
  );

  return { token, username: admin.username };
}

export async function getAdminById(id: number) {
  return prisma.admin.findUnique({
    where: { id },
    select: { id: true, username: true, createdAt: true },
  });
}
