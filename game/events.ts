import type { EventDefinition } from "./event-definition";

export const events: EventDefinition[] = [
  {
    eventCode: "OPAL-001",
    title: "Test Event",
    description: "This is the very first seeded event",
    tier: "Opal",
    choices: [
      {
        choiceCode: "OPAL-001-A",
        buttonLabel: "Choice One",
        outcomeText: "Outcome One",
        effects: {
          money: -10000,
          health: -5,
          reputation: -20,
          happiness: -5
        }
      },
      {
        choiceCode: "OPAL-001-B",
        buttonLabel: "Choice Two",
        outcomeText: "Outcome Two",
        effects: {
          money: -76000,
          health: -6,
          reputation: -25,
          happiness: -7
        }
      },
      {
        choiceCode: "OPAL-001-C",
        buttonLabel: "Choice Three",
        outcomeText: "Outcome Three",
        effects: {
          money: -64000,
          health: -2,
          reputation: -30,
          happiness: -10
        }
      },
    ]
  }
] 