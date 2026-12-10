const siderealStarts: [month: number, day: number, sign: string, sanskrit: string][] = [
  [1, 14, "Capricorn", "Makara"],
  [2, 13, "Aquarius", "Kumbha"],
  [3, 14, "Pisces", "Meena"],
  [4, 14, "Aries", "Mesha"],
  [5, 15, "Taurus", "Vrishabha"],
  [6, 15, "Gemini", "Mithuna"],
  [7, 17, "Cancer", "Karka"],
  [8, 17, "Leo", "Simha"],
  [9, 17, "Virgo", "Kanya"],
  [10, 18, "Libra", "Tula"],
  [11, 17, "Scorpio", "Vrishchika"],
  [12, 16, "Sagittarius", "Dhanu"],
];

export const siderealSunSign = (isoDate: string) => {
  const match = /^\d{4}-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const month = Number(match[1]);
  const day = Number(match[2]);

  let current = siderealStarts[siderealStarts.length - 1];
  for (const entry of siderealStarts) {
    if (month > entry[0] || (month === entry[0] && day >= entry[1])) current = entry;
  }
  return { sign: current[2], sanskrit: current[3] };
};
