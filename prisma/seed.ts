import { tiers } from "@/game/tiers";
import { prisma } from "@/lib/prisma"

async function main () {
  console.log("Seeding...");

  for (const tier of tiers) {
    await prisma.tier.upsert({
      where: {
        name: tier.name
      },

      update: {
        ...tier
      },

      create: {
        ...tier
      }
    })
  }

  const opalTier = await prisma.tier.findUnique({
    where: {
      name: "Opal"
    }
  })

  if (!opalTier) {
    throw new Error("Opal tier not found!")
  }
  
  const player = await prisma.player.upsert({
    where: {
      name: "Hero",
    },

    update: {}, //no need to update the name to Hero if its already Hero

    create: {
      name: "Hero"
    }
  })

  const defaultPlayerState = {
    money: 10000000,
    health: 100,
    reputation: 100,
    happiness: 100,
    currentTierId: opalTier.id,
  }

  await prisma.playerState.upsert({
    where: {
      playerId: player.id,
    },

    update: {
      ...defaultPlayerState
    },

    create: {
      playerId: player.id,
      ...defaultPlayerState
    }
  })

}

main()
  .catch(error => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect();
  })