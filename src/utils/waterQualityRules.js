/**
 * Rule-Based Water Quality Evaluation Engine
 * Provides deterministic classification based on environmental standards
 */

export const WATER_QUALITY_RULES = {
  CLEAN: {
    pH: { min: 6.5, max: 8.5 },
    TDS: { max: 300 }, // mg/L
    Turbidity: { max: 5 }, // NTU
  },
  POLLUTED: {
    pH: { min: 6.5, max: 8.5 },
    TDS: { min: 1000 }, // mg/L
    Turbidity: { min: 25 }, // NTU
  }
};

export const STATUS_COLORS = {
  'Clean': '#10B981',      // Green
  'Moderate': '#F59E0B',   // Yellow
  'Polluted': '#EF4444'    // Red
};

export const STATUS_DESCRIPTIONS = {
  'Clean': 'Water is safe for consumption and human use',
  'Moderate': 'Water quality is acceptable but monitor closely for changes',
  'Polluted': 'Water is unsafe - treatment or alternative source required'
};

/**
 * Evaluate water quality based on sensor readings
 * @param {number} pH - pH value (0-14)
 * @param {number} TDS - Total Dissolved Solids (mg/L)
 * @param {number} Turbidity - Turbidity (NTU)
 * @returns {Object} Evaluation result with status, color, and description
 */
export function evaluateWaterQuality(pH, TDS, Turbidity) {
  // Clean Range: all parameters within safe zones
  if (
    pH >= WATER_QUALITY_RULES.CLEAN.pH.min &&
    pH <= WATER_QUALITY_RULES.CLEAN.pH.max &&
    TDS <= WATER_QUALITY_RULES.CLEAN.TDS.max &&
    Turbidity <= WATER_QUALITY_RULES.CLEAN.Turbidity.max
  ) {
    return {
      status: 'Clean',
      color: STATUS_COLORS['Clean'],
      description: STATUS_DESCRIPTIONS['Clean']
    };
  }

  // Polluted Range: any parameter exceeds critical thresholds
  if (
    pH < 6.5 ||
    pH > 8.5 ||
    TDS > 1000 ||
    Turbidity >= 25
  ) {
    return {
      status: 'Polluted',
      color: STATUS_COLORS['Polluted'],
      description: STATUS_DESCRIPTIONS['Polluted']
    };
  }

  // Moderate Range: falls between clean and polluted
  return {
    status: 'Moderate',
    color: STATUS_COLORS['Moderate'],
    description: STATUS_DESCRIPTIONS['Moderate']
  };
}
