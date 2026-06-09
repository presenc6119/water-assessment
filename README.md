# Water Quality Assessment Dashboard

A deterministic, rule-based water quality monitoring system built with Next.js 14, React, and Tailwind CSS.

## Project Overview

This application provides a complete water quality assessment solution with:
- **Rule-Based Evaluation Engine** - Deterministic classification without machine learning
- **Real-Time Telemetry Grid** - Individual sensor metric monitoring with dynamic status indicators
- **Historical Data Tracking** - Complete audit trail of all water samples
- **Interactive Charts** - Trend visualization with regulatory limit overlays
- **Responsive Design** - Mobile-friendly dashboard interface

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **UI Library:** React 18 with Hooks
- **Styling:** Tailwind CSS 3
- **Charts:** Recharts (for trend visualization)
- **Language:** JavaScript (ES6+)
- **State Management:** React useState/useEffect

## File Structure

```
water assessment/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── water-sample/
│   │   │       └── route.js           # Backend API (POST/GET/DELETE)
│   │   ├── page.js                    # Main dashboard page
│   │   ├── layout.js                  # Root layout with metadata
│   │   └── globals.css                # Tailwind + custom styles
│   ├── components/
│   │   ├── TelemetryGrid.js           # Sensor metric display cards
│   │   ├── SampleForm.js              # Data entry form component
│   │   ├── TrendCharts.js             # Historical trend charts
│   │   └── HistoricalLogsTable.js     # Complete logs table
│   └── utils/
│       └── waterQualityRules.js       # Rule engine utilities
├── package.json                        # Dependencies
├── next.config.js                      # Next.js configuration
├── tailwind.config.js                  # Tailwind CSS configuration
├── postcss.config.js                   # PostCSS configuration
└── jsconfig.json                       # JS path aliases
```

## Rule-Based Evaluation Engine

The system uses deterministic rules based on environmental water quality standards:

### Clean Water
✓ pH between 6.5 and 8.5 (safe pH range)
✓ TDS ≤ 300 mg/L (low dissolved solids)
✓ Turbidity ≤ 5 NTU (high clarity)

### Moderate Water
⚠ Falls between Clean and Polluted thresholds
⚠ One or more parameters approaching limits
⚠ Requires continued monitoring

### Polluted Water
✗ pH < 6.5 OR pH > 8.5 (dangerous acidity/alkalinity)
✗ TDS > 1000 mg/L (excessive dissolved solids)
✗ Turbidity ≥ 25 NTU (high turbidity)

## Feature Breakdown

### 1. Backend API Route (`/api/water-sample`)

**POST Request** - Submit new water sample
```javascript
{
  pH: 7.2,
  TDS: 250,
  Turbidity: 2.5,
  Temperature: 25,
  Location: "Well Point A",
  Coordinates: "40.7128,-74.0060",
  Odor: "None",
  VisualColor: "Clear",
  ImageFileName: "sample.jpg"
}
```

**Response**
```javascript
{
  success: true,
  evaluation: {
    status: "Clean",
    color: "#10B981",
    description: "Water is safe for consumption"
  },
  sample: { /* full record with ID and timestamp */ }
}
```

**GET Request** - Retrieve all historical samples
Returns array of up to 100 most recent samples

**DELETE Request** - Clear all historical data
Administrative endpoint for testing/reset

### 2. TelemetryGrid Component

Displays four metric cards with dynamic color-based status:
- **Green** (Safe): Value within safe threshold
- **Yellow** (Warning): Value approaching limits
- **Red** (Critical): Value exceeds safe limits
- **Gray** (Not Available): No data provided

### 3. SampleForm Component

Comprehensive data entry form with:
- **Sensor Inputs:** pH, TDS, Turbidity, Temperature
- **Location Data:** Name and GPS coordinates
- **Observations:** Odor and visual color dropdowns
- **Image Upload:** Mock file input for photo capture
- **Validation:** Real-time error checking
- **Alerts:** Automatic algae detection when "Green/Algae" selected

### 4. TrendCharts Component

Three interactive line charts showing:
1. **pH Trend** - with safe range reference lines (6.5-8.5)
2. **TDS Trend** - with clean (300) and polluted (1000) limits
3. **Turbidity Trend** - with clean (5) and polluted (25) limits

Features:
- Dashed reference lines for regulatory limits
- Custom tooltips with detailed values
- Responsive layout
- Time-based X-axis

### 5. HistoricalLogsTable Component

Complete audit log with:
- Timestamp and location tracking
- All sensor readings displayed
- Dynamic status badges with colors
- Alert indicators for special conditions
- Summary footer with status distribution

## Setup & Installation

1. **Navigate to project directory**
   ```bash
   cd "c:\Users\farha\Desktop\water assessment"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Usage Guide

### Recording a Water Sample

1. Navigate to "Record New Water Sample" form
2. Enter required sensor readings:
   - pH (0-14)
   - TDS (0-2000+ mg/L)
   - Turbidity (0-50+ NTU)
3. Optionally add:
   - Temperature
   - Location name and coordinates
   - Odor and visual observations
   - Image file from smartphone
4. Click "Submit Sample"
5. System provides instant evaluation with status badge

### Monitoring Trends

- **Charts automatically update** when new samples are submitted
- **Reference lines show** regulatory limits for quick visual assessment
- **Hover over points** to see detailed values and timestamps

### Reviewing History

- **Table shows** all recorded samples in reverse chronological order
- **Status badges** provide instant visual feedback
- **Alert column** highlights special conditions (e.g., algae detection)
- **Summary footer** shows count of samples by status

## API Endpoints

### GET /api/water-sample
Retrieves all historical water samples

**Response**
```json
{
  "success": true,
  "data": [ /* array of samples */ ],
  "count": 42
}
```

### POST /api/water-sample
Submits new water sample for evaluation

**Required Fields:** pH, TDS, Turbidity

**Response** (201 Created)
```json
{
  "success": true,
  "message": "Water sample processed successfully",
  "evaluation": { /* status, color, description */ },
  "sample": { /* full record */ }
}
```

### DELETE /api/water-sample
Clears all historical data (for testing)

**Response**
```json
{
  "success": true,
  "message": "Historical data cleared"
}
```

## Color Coding System

| Status | Color | Hex Code | Meaning |
|--------|-------|----------|---------|
| Clean | Green | #10B981 | Safe for consumption |
| Moderate | Yellow | #F59E0B | Monitor closely |
| Polluted | Red | #EF4444 | Unsafe - needs treatment |

## Data Persistence

The current implementation uses **in-memory storage** with the following characteristics:
- Data persists during the session
- Maximum 100 most recent records kept in memory
- Data resets when server restarts
- No database configuration needed

### For Production Deployment

Replace the in-memory array in `/api/water-sample/route.js` with a database:
- MongoDB / PostgreSQL / Firebase
- Update GET/POST/DELETE handlers to use database queries
- Add user authentication if needed

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Tips

### Adding New Metrics

1. Update `TelemetryGrid.js` metrics array
2. Add rule thresholds to `waterQualityRules.js`
3. Include in form validation in `SampleForm.js`
4. Add to API request in `route.js`

### Customizing Thresholds

Edit `/src/utils/waterQualityRules.js`:
```javascript
WATER_QUALITY_RULES.CLEAN.pH = { min: 6.5, max: 8.5 }
```

### Styling Customization

Modify Tailwind config in `tailwind.config.js` or use inline Tailwind classes in components.

## Deployment

### Vercel (Recommended)
```bash
vercel --prod
```

### Traditional Server
```bash
npm run build
npm run start
```

## Troubleshooting

### Form validation failing
- Check that all required fields have valid numbers
- Verify pH is between 0-14

### Charts not displaying
- Ensure at least one water sample has been submitted
- Check browser console for errors

### API errors
- Verify server is running (`npm run dev`)
- Check that POST request includes all required fields

## License

This project is provided as-is for water quality assessment purposes.

## Support

For issues or questions, review the component documentation or check the console for error messages.
