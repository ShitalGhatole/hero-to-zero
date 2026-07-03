import { prisma } from "@/lib/prisma";

export async function getPlayer() {
  return prisma.player.findFirst({
    include: {
      playerState: true,
    }
  })
}