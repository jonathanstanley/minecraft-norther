export type WordingLine = {
  vanilla: string;
  next: string;
};

export const effects: WordingLine[] = [
  { vanilla: "Bad Omen", next: "Bad Sign" },
  { vanilla: "Raid Omen", next: "Raid Sign" },
  { vanilla: "Trial Omen", next: "Trial Sign" },
  { vanilla: "Ominous Bottle", next: "Unlucky Bottle" },
  { vanilla: "Blindness", next: "Blurry" },
  { vanilla: "Darkness", next: "Dim" },
  { vanilla: "Controls how much the Darkness effect pulses when a Warden or Sculk Shrieker gives it to you.", next: "Controls how much the Dim effect pulses when a Warden or Sculk Boom gives it to you." },
  { vanilla: "Infested", next: "Buggy" },
  { vanilla: "Potion of Infestation", next: "Potion of Bugs" },
  { vanilla: "Splash Potion of Infestation", next: "Splash Potion of Bugs" },
  { vanilla: "Lingering Potion of Infestation", next: "Lingering Potion of Bugs" },
  { vanilla: "Arrow of Infestation", next: "Arrow of Bugs" },
  { vanilla: "Wither", next: "Chill" },
  { vanilla: "Soul Speed", next: "Aurora Speed" },
  { vanilla: "Impaling", next: "Poking" },
  { vanilla: "Bane of Arthropods", next: "Strike of Arthropods" },
  { vanilla: "Curse of Binding", next: "Trick of Binding" },
  { vanilla: "Curse of Vanishing", next: "Trick of Vanishing" },
  { vanilla: "Strength of nausea and Nether portal screen distortion effects. At lower values, the nausea effect is replaced with a green overlay.", next: "Strength of nausea and Norther Portal screen distortion effects. At lower values, the nausea effect is replaced with a green overlay." },
];
