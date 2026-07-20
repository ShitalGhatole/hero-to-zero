import { events } from "@/game/events";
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

  for (const event of events) {
    const tier = await prisma.tier.findUnique({
      where: {
        name: event.tier
      }
    })

    if (!tier) {
      throw new Error(`Tier "${event.tier}" not found.`)
    }

    const createdEvent = await prisma.event.upsert({
      where: {
        eventCode: event.eventCode
      },

      update: {
        title: event.title,
        description: event.description,
        tierId: tier.id
      }, 

      create: {
        eventCode: event.eventCode,
        title: event.title,
        description: event.description,
        tierId: tier.id
      }
    })
    
    for (const choice of event.choices) {
      await prisma.choice.upsert({
        where: {
          choiceCode: choice.choiceCode
        },
  
        update: {
          buttonLabel: choice.buttonLabel,
          outcomeText: choice.outcomeText,
          eventId: createdEvent.id,
          moneyChange: choice.effects.money,
          healthChange: choice.effects.health,
          reputationChange: choice.effects.reputation,
          happinessChange: choice.effects.happiness,
        },
  
        create: {
          choiceCode: choice.choiceCode,
          buttonLabel: choice.buttonLabel,
          outcomeText: choice.outcomeText,
          eventId: createdEvent.id,
          moneyChange: choice.effects.money,
          healthChange: choice.effects.health,
          reputationChange: choice.effects.reputation,
          happinessChange: choice.effects.happiness,
        }
      })
    }
  }

  const opalEvents = await prisma.event.findMany({
    where: {
      tier: {
        name: "Opal",
      }
    }
  })

  if (opalEvents.length === 0) {
    throw new Error("No Opal events found.")
  }

  const randomEvent = opalEvents[Math.floor(Math.random() * opalEvents.length)]
  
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
    activeEventId: randomEvent.id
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