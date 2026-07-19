import { prisma } from "@/lib/prisma"

export async function getPlayerWithState(playerName: string) {
  return prisma.player.findUnique({
    where: {
      name: playerName,
    },

    include: {
      playerState: {
        include: {
          currentTier: true,
          activeEvent: {
            include: {
              choices: true,
            },
          },
        },
      },
    },
  })
}