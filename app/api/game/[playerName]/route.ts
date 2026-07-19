import { getPlayerWithState } from "@/repositories/game.repository";

export async function GET(
  request: Request, 
  {params}: {params: Promise<{ playerName: string}>}
) {
  const { playerName } = await params;

  const player =  await getPlayerWithState(playerName);

  if (!player) {
    return Response.json(
      { error: "Player not found" },
      { status: 404 }
    )
  }

  return Response.json(player)
}