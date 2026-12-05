const BLOCKED = [
  "hydrochloric",
  "sulfuric",
  "sulphuric",
  "nitric",
  "ammonia",
  "bleach",
  "mercury",
  "explosive",
  "gunpowder",
  "bunsen",
  "hydroxide",
  "peroxide",
  "poison",
  "toxic",
  "methanol",
  "solvent",
  "vinegar",
  "baking soda",
  "dry ice",
  "liquid nitrogen",
  "thermite",
  "chlorate",
  "phosphorus",
  "iodine",
];

export function classroomConcern(text: string) {
  const hay = text.toLocaleLowerCase("en");
  return BLOCKED.find((term) => hay.includes(term)) ?? null;
}
