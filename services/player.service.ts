import { getPlayer } from "@/repositories/player.repository";

export async function getPlayerData () {
  return getPlayer();
}