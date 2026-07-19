import { getPlayerWithState } from "@/repositories/game.repository";
import styles from "./page.module.css";

export default async function Home() {

  const player = await getPlayerWithState("Hero")

  return (
    <div className={styles.page}>
      <main>
        <h1>{player?.name}</h1>

        <p>Money: {player?.playerState?.money}</p>

        <p>Tier: {player?.playerState?.currentTier.name}</p>

        <h2>{player?.playerState?.activeEvent?.title}</h2>

        <p>{player?.playerState?.activeEvent?.description}</p>
      </main>
    </div>
  );
}
