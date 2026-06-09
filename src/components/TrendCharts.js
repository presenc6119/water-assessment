'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

/**
 * TrendCharts Component
 * Displays historical trends for pH, TDS, and Turbidity with regulatory limits
 */

export default function TrendCharts({ data = [] }) {
  // Transform API data to chart format
  const chartData = data.map((sample) => ({
    timestamp: new Date(sample.timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    date: new Date(sample.timestamp).toLocaleDateString(),
    pH: sample.pH,
    TDS: sample.TDS,
    Turbidity: sample.Turbidity
  }));

  // Regulatory limits for reference lines
  const LIMITS = {
    pH_MIN: 6.5,
    pH_MAX: 8.5,
    TDS_CLEAN: 300,
    TDS_POLLUTED: 1000,
    TURBIDITY_CLEAN: 5,
    TURBIDITY_POLLUTED: 25
  };

  // Custom tooltip to show more info
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded-lg shadow-lg">
          <p className="text-sm font-semibold text-gray-700">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value.toFixed(2)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
        <p className="text-gray-500 text-lg">
          No data available yet. Submit water samples to see historical trends.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* pH Trend Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">pH Level Trend</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="timestamp" 
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis domain={[5, 10]} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {/* Safe range reference lines */}
              <ReferenceLine
                y={LIMITS.pH_MIN}
                stroke="#10B981"
                strokeDasharray="5 5"
                label={{ value: `Min Safe (${LIMITS.pH_MIN})`, position: 'right', fill: '#10B981' }}
              />
              <ReferenceLine
                y={LIMITS.pH_MAX}
                stroke="#10B981"
                strokeDasharray="5 5"
                label={{ value: `Max Safe (${LIMITS.pH_MAX})`, position: 'right', fill: '#10B981' }}
              />
              
              {/* Actual pH line */}
              <Line
                type="monotone"
                dataKey="pH"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ fill: '#3B82F6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-600 mt-4">
          Green dashed lines indicate safe pH range (6.5 - 8.5)
        </p>
      </div>

      {/* TDS Trend Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Total Dissolved Solids (TDS) Trend</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="timestamp"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {/* Safe limit reference line */}
              <ReferenceLine
                y={LIMITS.TDS_CLEAN}
                stroke="#10B981"
                strokeDasharray="5 5"
                label={{ value: `Clean Limit (${LIMITS.TDS_CLEAN})`, position: 'right', fill: '#10B981' }}
              />
              
              {/* Polluted limit reference line */}
              <ReferenceLine
                y={LIMITS.TDS_POLLUTED}
                stroke="#EF4444"
                strokeDasharray="5 5"
                label={{ value: `Polluted Limit (${LIMITS.TDS_POLLUTED})`, position: 'right', fill: '#EF4444' }}
              />
              
              {/* Actual TDS line */}
              <Line
                type="monotone"
                dataKey="TDS"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-600 mt-4">
          💡 Green line = Clean threshold ({LIMITS.TDS_CLEAN}), Red line = Polluted threshold ({LIMITS.TDS_POLLUTED})
        </p>
      </div>

      {/* Turbidity Trend Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Turbidity Trend</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="timestamp"
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              
              {/* Safe limit reference line */}
              <ReferenceLine
                y={LIMITS.TURBIDITY_CLEAN}
                stroke="#10B981"
                strokeDasharray="5 5"
                label={{ value: `Clean Limit (${LIMITS.TURBIDITY_CLEAN})`, position: 'right', fill: '#10B981' }}
              />
              
              {/* Polluted limit reference line */}
              <ReferenceLine
                y={LIMITS.TURBIDITY_POLLUTED}
                stroke="#EF4444"
                strokeDasharray="5 5"
                label={{ value: `Polluted Limit (${LIMITS.TURBIDITY_POLLUTED})`, position: 'right', fill: '#EF4444' }}
              />
              
              {/* Actual Turbidity line */}
              <Line
                type="monotone"
                dataKey="Turbidity"
                stroke="#F59E0B"
                strokeWidth={2}
                dot={{ fill: '#F59E0B', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-xs text-gray-600 mt-4">
          💡 Green line = Clean threshold ({LIMITS.TURBIDITY_CLEAN}), Red line = Polluted threshold ({LIMITS.TURBIDITY_POLLUTED})
        </p>
      </div>
    </div>
  );
}
