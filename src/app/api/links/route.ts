import { NextResponse, NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"
import { getUserFromRequest } from "@/lib/middleware"
import { nanoid } from "nanoid"

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req)
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { url } = await req.json()
  if (!url)
    return NextResponse.json({ error: "URL required" }, { status: 400 })

  const code = nanoid(6)
  const link = await prisma.link.create({
    data: { url, code, userId: user.userId }
  })

  return NextResponse.json(link)
}

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req)
  if (!user)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const links = await prisma.link.findMany({
    where: { userId: user.userId },
    orderBy: { createdAt: "desc" }
  })

  return NextResponse.json(links)
}