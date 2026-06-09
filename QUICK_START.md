# Quick Start Guide - Water Quality Assessment Dashboard

## Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd "c:\Users\farha\Desktop\water assessment"
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Step 3: Submit Your First Water Sample

1. Scroll to "Record New Water Sample" section
2. Enter sensor readings:
   - **pH:** 7.2 (safe range: 6.5-8.5)
   - **TDS:** 250 (safe max: 300 mg/L)
   - **Turbidity:** 2.5 (safe max: 5 NTU)
3. Click "Submit Sample"
4. See instant evaluation with status badge

### Step 4: View Results

Your submission will immediately:
- ✅ Show current status at the top
- ✅ Display in the telemetry grid
- ✅ Appear in the historical logs table
- ✅ Contribute to trend charts (with 2+ samples)

## 📊 Understanding the Dashboard

### Status Indicators
- Green - Water is safe for consumption
- Yellow - Water is acceptable but monitor
- Red - Water is unsafe, treatment needed

### What Each Section Does

**Current Water Quality Status**
- Individual metric cards with real-time values
- Color-coded based on safety thresholds
- Shows safe range for each parameter

**Record New Water Sample**
- Line charts for pH, TDS, and Turbidity
- Regulatory limit overlays (dashed lines)
- Hover for detailed values

**Complete Log**
- Full audit trail of all samples
- Sortable by timestamp
- Clear all data button (for testing)

## 🧪 Test Data - Try These Scenarios

### Scenario 1: Clean Water
```
pH: 7.0
TDS: 200
Turbidity: 2.0
Expected: Clean ✅
```

### Scenario 2: Moderate Water
```
pH: 6.2
TDS: 450
Turbidity: 8.0
Expected: Moderate ⚠️
```

### Scenario 3: Polluted Water
```
pH: 5.0
TDS: 1500
Turbidity: 30.0
Expected: Polluted ❌
```

## Mobile Usage

The dashboard is fully responsive:

## Available Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Customization Guide

### Change Status Colors
Edit `src/utils/waterQualityRules.js`:
```javascript
STATUS_COLORS = {
  'Clean': '#10B981',      // Change green
  'Moderate': '#F59E0B',   // Change yellow
  'Polluted': '#EF4444'    // Change red
}
```

### Adjust Thresholds
Edit same file:
```javascript
WATER_QUALITY_RULES.CLEAN.pH = { min: 6.5, max: 8.5 }
WATER_QUALITY_RULES.CLEAN.TDS = { max: 300 }
```

### Modify Form Fields
Edit `src/components/SampleForm.js` to add/remove inputs

### Change Chart Styling
Edit `src/components/TrendCharts.js` Recharts configuration

## API Reference

All endpoints at `/api/water-sample`:

### Submit Sample (POST)
```javascript
fetch('/api/water-sample', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    pH: 7.2,
    TDS: 250,
    Turbidity: 2.5,
    Temperature: 25,
    Location: 'Well A',
    Coordinates: '40.7128,-74.0060',
    Odor: 'None',
    VisualColor: 'Clear',
    ImageFileName: 'photo.jpg'
  })
})
```

### Get History (GET)
```javascript
fetch('/api/water-sample')
```

### Clear Data (DELETE)
```javascript
fetch('/api/water-sample', { method: 'DELETE' })
```

## Common Issues & Solutions

**Issue:** Form won't submit
- Solution: Verify all required fields have valid numbers
- Check pH is 0-14, TDS ≥ 0, Turbidity ≥ 0

**Issue:** Charts not showing
- Solution: You need 2+ samples for trends
- Submit multiple test samples

**Issue:** Page not loading
- Solution: Check server is running (`npm run dev`)
- Verify port 3000 is available

**Issue:** Styles not applying
- Solution: Run `npm install` to get Tailwind CSS
- Clear browser cache (Ctrl+Shift+Delete)

## File Guide

| File | Purpose |
|------|---------|
| `src/app/page.js` | Main dashboard (view this first) |
| `src/app/api/water-sample/route.js` | Backend logic |
| `src/components/SampleForm.js` | Data entry form |
| `src/components/TelemetryGrid.js` | Metric cards |
| `src/components/TrendCharts.js` | Trend visualization |
| `src/components/HistoricalLogsTable.js` | Data table |
| `src/utils/waterQualityRules.js` | Rule engine |

## Next Steps

1. **Install:** npm install
2. **Run:** npm run dev
3. **Test:** Submit 3-5 samples with different values
4. **Explore:** Try different parameter combinations
5. **Customize:** Modify colors, thresholds, or form fields
6. **Deploy:** Use npm run build && npm run start

## Tips

- Create Multiple Locations: Use Location field to track different water sources
- Monitor Trends: Watch charts over time as you submit more samples
- Test Alerts: Try "Green/Algae" in visual color to see alert system
- Export Data: Log data can be screenshotted or printed
- Reset Data: Clear all with "Clear All" button in logs table

## Need Help?

1. Check browser console (F12) for error messages
2. Review `README.md` for detailed documentation
3. Check `waterQualityRules.js` for rule definitions
4. Component files have detailed comments

---

**Ready to monitor water quality? Start with npm install and npm run dev!**
