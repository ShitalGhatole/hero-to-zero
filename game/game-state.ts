export interface GameState {
  player: PlayerInfo
  stats: PlayerStats
  tier: TierInfo
  event: EventInfo
}

export interface PlayerInfo {
  name: string
}

export interface PlayerStats { 
  money: number
  health: number
  reputation: number
  happiness: number
}
export interface TierInfo { 
  name: string
  title: string
}
export interface EventInfo { 
  title: string
  description: string
  choices: ChoiceInfo[]
}

interface ChoiceInfo {
  id: number
  buttonLabel: string
  subtitle?: string
}