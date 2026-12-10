const chaldeanGroups: Record<number, string> = {
  1: "AIJQY",
  2: "BKR",
  3: "CGLS",
  4: "DMT",
  5: "EHNX",
  6: "UVW",
  7: "OZ",
  8: "FP",
};

export const chaldeanValues: Record<string, number> = Object.fromEntries(
  Object.entries(chaldeanGroups).flatMap(([value, letters]) => [...letters].map((letter) => [letter, Number(value)])),
);

const masterNumbers = new Set([11, 22, 33]);

const digitSum = (value: number) => [...String(value)].reduce((total, digit) => total + Number(digit), 0);

export const reduceNumber = (value: number, keepMasters = true): number => {
  let current = value;
  while (current > 9 && !(keepMasters && masterNumbers.has(current))) {
    current = digitSum(current);
  }
  return current;
};

export const rootNumber = (value: number) => reduceNumber(value, false);

export const nameNumber = (name: string) => {
  const compound = [...name.toUpperCase()].reduce((total, letter) => total + (chaldeanValues[letter] ?? 0), 0);
  return { compound, reduced: reduceNumber(compound) };
};

const parseDate = (isoDate: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const [, year, month, day] = match;
  return { year, month, day };
};

export const birthNumber = (isoDate: string) => {
  const parts = parseDate(isoDate);
  return parts ? reduceNumber(Number(parts.day)) : null;
};

export const lifePathNumber = (isoDate: string) => {
  const parts = parseDate(isoDate);
  if (!parts) return null;
  return reduceNumber(digitSum(Number(`${parts.year}${parts.month}${parts.day}`)));
};

const harmonyGroups = [
  [1, 5, 7],
  [2, 4, 8],
  [3, 6, 9],
];

export const compatibilityScore = (a: number, b: number) => {
  const rootA = rootNumber(a);
  const rootB = rootNumber(b);
  if (rootA === rootB) return 92;
  if (harmonyGroups.some((group) => group.includes(rootA) && group.includes(rootB))) return 84;
  return 64 + ((rootA + rootB) % 4) * 3;
};

export const numberMeaningKey = (value: number) => (masterNumbers.has(value) ? value : rootNumber(value));
