import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import { notFound } from "next/navigation"

export default async function RedirectPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params

  const link = await prisma.link.findUnique({ where: { code } })
  if (!link) return notFound()

  await prisma.link.update({
    where: { code },
    data: { clicks: { increment: 1 } }
  })

  redirect(link.url)
}
