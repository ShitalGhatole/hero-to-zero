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
        outcomeText: "Outcome One"
      },
      {
        choiceCode: "OPAL-001-B",
        buttonLabel: "Choice Two",
        outcomeText: "Outcome Two"
      },
      {
        choiceCode: "OPAL-001-C",
        buttonLabel: "Choice Three",
        outcomeText: "Outcome Three"
      },
    ]
  }
] 