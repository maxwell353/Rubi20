export const attributeBudget = 10;
export const attributeCosts = [ -1, 0, 1, 2, 4, 7 ] as const;
export const attributeCost = (score: number) => attributeCosts[score + 1];

function rollAttribute() {
  const dice = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)).sort((a, b) => b - a);
  const total = dice[0] + dice[1] + dice[2];
  const score = Math.max(-2, Math.floor((total - 10) / 2));
  return { total, score };
}

export function rollAttributes() {
  const rolls = Array.from({ length: 6 }, rollAttribute);
  while (rolls.reduce((sum, roll) => sum + roll.score, 0) < 6) {
    const lowest = rolls.reduce((index, roll, current) => roll.total < rolls[index].total ? current : index, 0);
    rolls[lowest] = rollAttribute();
  }
  return rolls;
}
