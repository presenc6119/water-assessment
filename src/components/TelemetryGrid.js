'use client';

/**
 * TelemetryGrid Component
 * Displays individual sensor metric cards with dynamic status-based styling
 */

export default function TelemetryGrid({ data }) {
  // Define metric thresholds for visual feedback
  const metrics = [
    {
      label: 'pH Level',
      value: data?.pH || '--',
      unit: '',
      min: 6.5,
      max: 8.5,
      type: 'range'
    },
    {
      label: 'TDS',
      value: data?.TDS || '--',
      unit: 'mg/L',
      min: 0,
      max: 300,
      type: 'max'
    },
    {
      label: 'Turbidity',
      value: data?.Turbidity || '--',
      unit: 'NTU',
      min: 0,
      max: 5,
      type: 'max'
    },
    {
      label: 'Temperature',
      value: data?.Temperature || '--',
      unit: '°C',
      type: 'none'
    }
  ];

  /**
   * Determine status color based on thresholds
   */
  const getMetricStatus = (metric) => {
    if (typeof metric.value !== 'number') return 'gray';

    if (metric.type === 'range') {
      // pH has a safe range
      if (metric.value >= metric.min && metric.value <= metric.max) {
        return 'green'; // Safe
      } else if (
        (metric.value >= 6.0 && metric.value < 6.5) ||
        (metric.value > 8.5 && metric.value <= 9.0)
      ) {
        return 'yellow'; // Warning
      } else {
        return 'red'; // Critical
      }
    } else if (metric.type === 'max') {
      // Maximum threshold metrics
      if (metric.value <= metric.max) {
        return 'green'; // Safe
      } else if (metric.value <= metric.max * 2) {
        return 'yellow'; // Warning
      } else {
        return 'red'; // Critical
      }
    }

    return 'gray';
  };

  const getColorClasses = (status) => {
    const colors = {
      green: {
        border: 'border-green-500',
        bg: 'bg-green-50',
        text: 'text-green-700',
        badge: 'bg-green-100 text-green-800'
      },
      yellow: {
        border: 'border-yellow-500',
        bg: 'bg-yellow-50',
        text: 'text-yellow-700',
        badge: 'bg-yellow-100 text-yellow-800'
      },
      red: {
        border: 'border-red-500',
        bg: 'bg-red-50',
        text: 'text-red-700',
        badge: 'bg-red-100 text-red-800'
      },
      gray: {
        border: 'border-gray-300',
        bg: 'bg-gray-50',
        text: 'text-gray-600',
        badge: 'bg-gray-100 text-gray-700'
      }
    };
    return colors[status];
  };

  const getStatusLabel = (status) => {
    return {
      green: 'Safe',
      yellow: 'Warning',
      red: 'Critical',
      gray: 'No Data'
    }[status];
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const status = getMetricStatus(metric);
        const colors = getColorClasses(status);

        return (
          <div
            key={index}
            className={`border rounded-lg p-6 ${colors.border} ${colors.bg} transition-all duration-200 hover:shadow-sm`}
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-sm font-semibold text-gray-700">
                {metric.label}
              </h3>
              <span className={`text-xs font-bold px-2 py-1 rounded ${colors.badge}`}>
                {getStatusLabel(status)}
              </span>
            </div>

            {/* Value Display */}
            <div className={`text-3xl font-bold ${colors.text} mb-2`}>
              {typeof metric.value === 'number' ? metric.value.toFixed(2) : metric.value}
              <span className="text-sm ml-2">{metric.unit}</span>
            </div>

            {/* Threshold Info */}
            {metric.type !== 'none' && (
              <div className="text-xs text-gray-600 space-y-1">
                {metric.type === 'range' && (
                  <p>Safe Range: {metric.min} - {metric.max}</p>
                )}
                {metric.type === 'max' && (
                  <p>Max Safe: {metric.max} {metric.unit}</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
