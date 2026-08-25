const { calculateStraightLineDepreciation } = require("../services/depreciation.service");

function calculateAssetDepreciation(req, res) {
  const { cost, salvageValue, duration } = req.body;

  if (cost === undefined || salvageValue === undefined || duration === undefined) {
    return res.status(400).json({ error: "All fields are required: cost, salvageValue, duration" });
  }

  if (typeof cost !== "number" || !Number.isFinite(cost) || cost <= 0) {
    return res.status(400).json({ error: "Cost must be a positive number" });
  }

  if (typeof salvageValue !== "number" || !Number.isFinite(salvageValue) || salvageValue < 0) {
    return res.status(400).json({ error: "Salvage value must be a number greater than or equal to 0" });
  }

  if (salvageValue > cost) {
    return res.status(400).json({ error: "Salvage value cannot be greater than cost" });
  }

  if (!Number.isInteger(duration) || duration <= 0) {
    return res.status(400).json({ error: "Duration must be a positive integer" });
  }

  const result = calculateStraightLineDepreciation(cost, salvageValue, duration);
  return res.status(200).json(result);
}

module.exports = { calculateAssetDepreciation };
