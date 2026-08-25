function calculateStraightLineDepreciation(cost, salvageValue, duration) {
  const annualDepreciation = (cost - salvageValue) / duration;

  const yearlyDepreciation = Array.from({ length: duration }, (_, index) => ({
    year: index + 1,
    depreciation: annualDepreciation,
  }));

  return { yearlyDepreciation };
}

module.exports = { calculateStraightLineDepreciation };
