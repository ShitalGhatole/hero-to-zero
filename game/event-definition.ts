export interface EventDefinition {
  eventCode: string
  title: string
  description: string
  tier: string
  choices: ChoiceDefinition[]
}

export interface ChoiceDefinition {
  choiceCode: string
  buttonLabel: string
  outcomeText: string
}