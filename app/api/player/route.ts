import { getPlayerData } from "@/services/player.service";
import { NextResponse } from "next/server";

export async function GET () {
  const player = await getPlayerData();
  return NextResponse.json(player);
}