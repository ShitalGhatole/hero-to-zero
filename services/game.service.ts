  import { prisma } from "@/lib/prisma";
  import { getPlayerWithState } from "@/repositories/game.repository";

  export async function playChoice (playerName: string, choiceCode: string) {
    const player = await getPlayerWithState(playerName)

    if (!player || !player.playerState) {
      throw new Error("Player not found.")
    }

    const choice = await prisma.choice.findUnique({
      where: {
        choiceCode: choiceCode
      }
    })

    if (!choice) {
      throw new Error("Choice not found.")
    }

    if (choice.eventId !== player.playerState.activeEventId) {
      throw new Error("This choice does not belong to the current event")
    }

    const nextEvents = await prisma.event.findMany({
      where: {
        tierId: player.playerState.currentTierId,
        
        id: {
          not: player.playerState.activeEventId,
        }
      },

    })

    let nextEventId = player.playerState.activeEventId

    if (nextEvents.length > 0) {
      const randomEvent = nextEvents[Math.floor(Math.random() * nextEvents.length)]

      nextEventId = randomEvent.id
    }

    const updatedPlayerState = await prisma.playerState.update({
      where: {
        playerId: player.id
      },

      data: {
        money: {
          increment: choice.moneyChange
        },

        health: {
          increment: choice.healthChange
        },

        reputation: {
          increment: choice.reputationChange
        },

        happiness: {
          increment: choice.happinessChange
        },

        activeEventId: nextEventId,
      }
    })

    return updatedPlayerState
  }