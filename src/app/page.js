'use client';

import { useState, useEffect } from 'react';
import TelemetryGrid from '@/components/TelemetryGrid';
import SampleForm from '@/components/SampleForm';
import TrendCharts from '@/components/TrendCharts';
import HistoricalLogsTable from '@/components/HistoricalLogsTable';

export default function Home() {
  const [historicalData, setHistoricalData] = useState([]);
  const [lastSample, setLastSample] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * Fetch historical data on component mount
   */
  useEffect(() => {
    fetchHistoricalData();
  }, []);

  /**
   * Fetch all historical water samples from API
   */
  const fetchHistoricalData = async () => {
    try {
      const response = await fetch('/api/water-sample');
      if (!response.ok) throw new Error('Failed to fetch data');

      const result = await response.json();
      if (result.success) {
        setHistoricalData(result.data || []);
        if (result.data && result.data.length > 0) {
          setLastSample(result.data[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load historical data');
    }
  };

  /**
   * Submit new water sample
   */
  const handleSubmitSample = async (formData) => {
    setIsLoading(true);
    setError('');

    try {
      // If formData has imageDataUrl, include it
      const submitData = { ...formData };
      
      const response = await fetch('/api/water-sample', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit sample');
      }

      const result = await response.json();

      if (result.success) {
        // Update local state with new sample (preserves imageDataUrl if present)
        setLastSample(result.sample);
        setHistoricalData(prev => [result.sample, ...prev]);

        return {
          success: true,
          message: result.message
        };
      } else {
        throw new Error(result.error);
      }
    } catch (err) {
      console.error('Error submitting sample:', err);
      const errorMsg = err.message || 'Failed to submit water sample';
      setError(errorMsg);

      return {
        success: false,
        error: errorMsg
      };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Clear all historical data
   */
  const handleClearData = async () => {
    if (!window.confirm('Are you sure you want to delete all historical data? This cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch('/api/water-sample', {
        method: 'DELETE'
      });

      if (response.ok) {
        setHistoricalData([]);
        setLastSample(null);
      } else {
        setError('Failed to clear data');
      }
    } catch (err) {
      console.error('Error clearing data:', err);
      setError('Failed to clear data');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Water Quality Assessment
                </h1>
                <p className="text-xs text-gray-500">
                  Real-time monitoring system
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                <a href="#samples" className="hover:text-gray-900 transition">Samples</a>
                <a href="#trends" className="hover:text-gray-900 transition">Trends</a>
                <a href="#logs" className="hover:text-gray-900 transition">Logs</a>
              </div>
              
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg">
            <p className="font-semibold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Current Status Section */}
        {lastSample && (
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900">Current Water Quality Status</h2>
              <div
                className="px-4 py-2 rounded-lg text-white font-bold text-lg"
                style={{ backgroundColor: lastSample.color }}
              >
                {lastSample.status}
              </div>
            </div>

            {/* Last Sample Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border border-gray-200" style={{ borderLeftColor: lastSample.color }}>
              <p className="text-gray-600">
                <span className="font-semibold">Last recorded at:</span>{' '}
                {new Date(lastSample.timestamp).toLocaleString()}
              </p>
              {lastSample.location && (
                <p className="text-gray-600">
                  <span className="font-semibold">Location:</span> {lastSample.location}
                </p>
              )}
              <p className="text-gray-600 mt-2">
                <span className="font-semibold">Assessment:</span> {lastSample.description}
              </p>
            </div>

            {/* Sample Image Display */}
            {lastSample.imageDataUrl && (
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Water Sample Image</h3>
                <div className="flex justify-center">
                  <img 
                    src={lastSample.imageDataUrl} 
                    alt="Water sample" 
                    className="max-w-md w-full h-auto rounded-lg border border-gray-200"
                  />
                </div>
                {lastSample.ImageFileName && (
                  <p className="text-xs text-gray-500 mt-4 text-center">
                    File: {lastSample.ImageFileName}
                  </p>
                )}
              </div>
            )}

            {/* Telemetry Grid */}
            <TelemetryGrid data={lastSample} />
          </section>
        )}

        {/* Data Entry Form */}
        <section className="space-y-4" id="samples">
          <h2 className="text-2xl font-bold text-gray-900">Record New Water Sample</h2>
          <SampleForm onSubmit={handleSubmitSample} isLoading={isLoading} />
        </section>

        {/* Charts Section */}
        {historicalData.length > 0 && (
          <section className="space-y-4" id="trends">
            <h2 className="text-2xl font-bold text-gray-900">Historical Trends</h2>
            <TrendCharts data={historicalData} />
          </section>
        )}

        {/* Historical Logs Table */}
        <section className="space-y-4" id="logs">
          <h2 className="text-2xl font-bold text-gray-900">Complete Log</h2>
          <HistoricalLogsTable data={historicalData} onClearData={handleClearData} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>
            Water Quality Assessment Dashboard
          </p>
          <p className="text-sm mt-2">
            Regulatory Standards: pH (6.5-8.5) | TDS Clean ≤300 mg/L | Turbidity Clean ≤5 NTU
          </p>
          <p className="text-xs text-gray-600 mt-4">
            Built with Next.js 14 | Tailwind CSS | React Hooks | Recharts
          </p>
        </div>
      </footer>
    </div>
  );
}
