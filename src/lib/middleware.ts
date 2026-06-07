import { verifyToken } from "@/lib/auth"
import { NextRequest } from "next/server"

export function getUserFromRequest(req: NextRequest) {
  const auth = req.headers.get("authorization")
  if (!auth || !auth.startsWith("Bearer ")) return null
  const token = auth.split(" ")[1]
  return verifyToken(token)
}