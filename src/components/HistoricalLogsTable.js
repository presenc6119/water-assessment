'use client';

import { useState } from 'react';

/**
 * HistoricalLogsTable Component
 * Displays historical water samples with status badges and filtering
 * Includes image gallery access for all stored sample images
 */

export default function HistoricalLogsTable({ data = [], onClearData }) {
  const [selectedImage, setSelectedImage] = useState(null);

  // Get status badge styling
  const getStatusBadge = (status, color) => {
    const styles = {
      'Clean': 'bg-green-100 text-green-800 border border-green-400',
      'Moderate': 'bg-yellow-100 text-yellow-800 border border-yellow-400',
      'Polluted': 'bg-red-100 text-red-800 border border-red-400'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${styles[status] || 'bg-gray-100'}`}>
        {status}
      </span>
    );
  };

  // Format timestamp to readable format
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
        <p className="text-gray-500 text-lg">
          No historical data yet. Submit your first water sample to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* Header with Clear Action */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 flex justify-between items-center">
        <h3 className="text-xl font-bold text-white">
          Historical Logs ({data.length} entries)
        </h3>
        {data.length > 0 && (
          <button
            onClick={onClearData}
            className="px-3 py-1 bg-gray-600 hover:bg-gray-700 text-white text-sm rounded transition"
            title="Clear all historical data"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Timestamp
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Location
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                pH
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                TDS (mg/L)
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                Turbidity (NTU)
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                Temp (°C)
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                Status
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                Alerts
              </th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                Image
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((sample, index) => (
              <tr
                key={sample.id || index}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                {/* Timestamp */}
                <td className="px-6 py-4 text-sm text-gray-700 font-medium whitespace-nowrap">
                  {formatTime(sample.timestamp)}
                </td>

                {/* Location */}
                <td className="px-6 py-4 text-sm text-gray-700">
                  {sample.location}
                  {sample.coordinates && (
                    <div className="text-xs text-gray-500 mt-1">
                      {sample.coordinates}
                    </div>
                  )}
                </td>

                {/* pH */}
                <td className="px-6 py-4 text-sm text-center font-semibold text-gray-800">
                  {typeof sample.pH === 'number' ? sample.pH.toFixed(2) : '--'}
                </td>

                {/* TDS */}
                <td className="px-6 py-4 text-sm text-center font-semibold text-gray-800">
                  {typeof sample.TDS === 'number' ? sample.TDS.toFixed(0) : '--'}
                </td>

                {/* Turbidity */}
                <td className="px-6 py-4 text-sm text-center font-semibold text-gray-800">
                  {typeof sample.Turbidity === 'number' ? sample.Turbidity.toFixed(2) : '--'}
                </td>

                {/* Temperature */}
                <td className="px-6 py-4 text-sm text-center text-gray-700">
                  {typeof sample.Temperature === 'number' 
                    ? sample.Temperature.toFixed(1) 
                    : '--'}
                </td>

                {/* Status Badge */}
                <td className="px-6 py-4 text-center">
                  {getStatusBadge(sample.status, sample.color)}
                </td>

                {/* Alerts */}
                <td className="px-6 py-4 text-center">
                  {sample.alerts && sample.alerts.length > 0 ? (
                    <div className="space-y-2">
                      {sample.alerts.map((alert, idx) => (
                        <div key={idx} className="inline-block">
                          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded border border-yellow-400">
                            ⚠ {alert.type}
                          </span>
                          <div className="text-xs text-gray-600 mt-1">
                            {alert.message}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-gray-400 text-sm">−</span>
                  )}
                </td>

                {/* Image Indicator */}
                <td className="px-6 py-4 text-center">
                  {sample.imageDataUrl ? (
                    <button
                      onClick={() => setSelectedImage(sample)}
                      className="px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-800 text-xs font-semibold rounded border border-blue-400 transition"
                      title="Click to view sample image"
                    >
                      View Image
                    </button>
                  ) : (
                    <span className="text-gray-400 text-sm">No Image</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Stats */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Total Samples */}
          <div className="text-center">
            <p className="text-sm text-gray-600">Total Samples</p>
            <p className="text-2xl font-bold text-gray-800">{data.length}</p>
          </div>

          {/* Clean Count */}
          <div className="text-center">
            <p className="text-sm text-gray-600">Clean Status</p>
            <p className="text-2xl font-bold text-green-600">
              {data.filter(s => s.status === 'Clean').length}
            </p>
          </div>

          {/* Moderate Count */}
          <div className="text-center">
            <p className="text-sm text-gray-600">Moderate Status</p>
            <p className="text-2xl font-bold text-yellow-600">
              {data.filter(s => s.status === 'Moderate').length}
            </p>
          </div>

          {/* Polluted Count */}
          <div className="text-center">
            <p className="text-sm text-gray-600">Polluted Status</p>
            <p className="text-2xl font-bold text-red-600">
              {data.filter(s => s.status === 'Polluted').length}
            </p>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-96 overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-gray-800 to-gray-900 px-6 py-4 flex justify-between items-center border-b border-gray-200">
              <h3 className="text-lg font-bold text-white">
                Water Sample Image
              </h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-white hover:bg-gray-700 px-3 py-1 rounded transition font-bold text-xl"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Sample Info */}
              <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 font-semibold">Location</p>
                  <p className="text-gray-900">{selectedImage.location}</p>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold">Timestamp</p>
                  <p className="text-gray-900">
                    {new Date(selectedImage.timestamp).toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold">Status</p>
                  <div
                    className="px-3 py-1 rounded-full text-white font-semibold text-center w-fit"
                    style={{ backgroundColor: selectedImage.color }}
                  >
                    {selectedImage.status}
                  </div>
                </div>
                <div>
                  <p className="text-gray-600 font-semibold">File Name</p>
                  <p className="text-gray-900 text-xs truncate">
                    {selectedImage.ImageFileName || 'Unnamed'}
                  </p>
                </div>
              </div>

              {/* Image Display */}
              <div className="flex justify-center bg-gray-100 rounded-lg p-4">
                <img 
                  src={selectedImage.imageDataUrl} 
                  alt="Water sample" 
                  className="max-w-full h-auto rounded-lg"
                />
              </div>

              {/* Water Quality Data */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-xs font-semibold">pH</p>
                  <p className="text-lg font-bold text-gray-900">
                    {selectedImage.pH.toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-xs font-semibold">TDS (mg/L)</p>
                  <p className="text-lg font-bold text-gray-900">
                    {selectedImage.TDS.toFixed(0)}
                  </p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-xs font-semibold">Turbidity</p>
                  <p className="text-lg font-bold text-gray-900">
                    {selectedImage.Turbidity.toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600 text-xs font-semibold">Temp (°C)</p>
                  <p className="text-lg font-bold text-gray-900">
                    {selectedImage.Temperature ? selectedImage.Temperature.toFixed(1) : '--'}
                  </p>
                </div>
              </div>

              {/* Assessment */}
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Assessment:</span> {selectedImage.description}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-gray-200 px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setSelectedImage(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
