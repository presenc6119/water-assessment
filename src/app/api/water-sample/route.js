// Mock in-memory database for historical logs
let waterSampleHistory = [];

/**
 * Rule-Based Water Quality Evaluation Engine
 * Deterministic, non-ML based assessment
 */
function evaluateWaterQuality(pH, TDS, Turbidity) {
  const CLEAN_MIN_PH = 6.5;
  const CLEAN_MAX_PH = 8.5;
  const CLEAN_MAX_TDS = 300;
  const CLEAN_MAX_TURBIDITY = 5;

  const POLLUTED_MIN_PH = 6.5;
  const POLLUTED_MAX_PH = 8.5;
  const POLLUTED_MIN_TDS = 1000;
  const POLLUTED_MIN_TURBIDITY = 25;

  // Clean Range: all parameters within safe zones
  if (
    pH >= CLEAN_MIN_PH &&
    pH <= CLEAN_MAX_PH &&
    TDS <= CLEAN_MAX_TDS &&
    Turbidity <= CLEAN_MAX_TURBIDITY
  ) {
    return {
      status: 'Clean',
      color: '#10B981', // Green
      description: 'Water is safe for consumption'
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
      color: '#EF4444', // Red
      description: 'Water is unsafe - treatment required'
    };
  }

  // Moderate Range: falls between clean and polluted
  return {
    status: 'Moderate',
    color: '#F59E0B', // Amber/Yellow
    description: 'Water quality is acceptable but monitor closely'
  };
}

/**
 * GET endpoint - Returns all historical water samples
 */
export async function GET(request) {
  try {
    return new Response(JSON.stringify({
      success: true,
      data: waterSampleHistory,
      count: waterSampleHistory.length
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to retrieve water samples'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

/**
 * POST endpoint - Submits new water sample for evaluation
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // Extract form data
    const {
      pH,
      TDS,
      Turbidity,
      Temperature,
      Location,
      Coordinates,
      Odor,
      VisualColor,
      ImageFileName,
      imageDataUrl
    } = body;

    // Validate numeric inputs
    if (
      typeof pH !== 'number' ||
      typeof TDS !== 'number' ||
      typeof Turbidity !== 'number' ||
      pH < 0 || pH > 14 ||
      TDS < 0 ||
      Turbidity < 0
    ) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Invalid input parameters. pH (0-14), TDS (≥0), Turbidity (≥0) required.'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Evaluate water quality using rule engine
    const evaluation = evaluateWaterQuality(pH, TDS, Turbidity);

    // Check for algae alert
    let alerts = [];
    if (VisualColor === 'Green/Algae') {
      alerts.push({
        type: 'ALGAE_DETECTED',
        message: 'High Algae Content Detected (Manual Check Required)',
        severity: 'warning'
      });
    }

    // Create new sample record with timestamp
    const newSample = {
      id: waterSampleHistory.length + 1,
      timestamp: new Date().toISOString(),
      location: Location || 'Unknown',
      coordinates: Coordinates || null,
      pH,
      TDS,
      Turbidity,
      Temperature: Temperature || null,
      Odor: Odor || 'Not Recorded',
      VisualColor: VisualColor || 'Not Recorded',
      ImageFileName: ImageFileName || null,
      imageDataUrl: imageDataUrl || null,
      ...evaluation,
      alerts
    };

    // Add to mock database (keep last 100 records)
    waterSampleHistory.unshift(newSample);
    if (waterSampleHistory.length > 100) {
      waterSampleHistory.pop();
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'Water sample processed successfully',
      evaluation: {
        ...evaluation,
        alerts
      },
      sample: newSample
    }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('API Error:', error);
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to process water sample: ' + error.message
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

/**
 * DELETE endpoint - Clears all historical data (for testing)
 */
export async function DELETE(request) {
  try {
    waterSampleHistory = [];
    return new Response(JSON.stringify({
      success: true,
      message: 'Historical data cleared'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Failed to clear data'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
