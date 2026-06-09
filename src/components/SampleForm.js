'use client';

import { useState } from 'react';

/**
 * SampleForm Component
 * Controlled form for water quality data submission
 */

export default function SampleForm({ onSubmit, isLoading = false }) {
  const [formData, setFormData] = useState({
    pH: '',
    TDS: '',
    Turbidity: '',
    Temperature: '',
    Location: '',
    Coordinates: '',
    Odor: 'None',
    VisualColor: 'Clear',
    ImageFileName: ''
  });

  const [imageFile, setImageFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * Validate numeric inputs
   */
  const validateForm = () => {
    const newErrors = {};

    if (formData.pH === '' || isNaN(formData.pH)) {
      newErrors.pH = 'Valid pH value required (0-14)';
    } else if (formData.pH < 0 || formData.pH > 14) {
      newErrors.pH = 'pH must be between 0 and 14';
    }

    if (formData.TDS === '' || isNaN(formData.TDS)) {
      newErrors.TDS = 'Valid TDS value required';
    } else if (formData.TDS < 0) {
      newErrors.TDS = 'TDS cannot be negative';
    }

    if (formData.Turbidity === '' || isNaN(formData.Turbidity)) {
      newErrors.Turbidity = 'Valid Turbidity value required';
    } else if (formData.Turbidity < 0) {
      newErrors.Turbidity = 'Turbidity cannot be negative';
    }

    if (formData.Temperature !== '' && isNaN(formData.Temperature)) {
      newErrors.Temperature = 'Temperature must be a valid number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form field changes
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Handle file input
   */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setFormData(prev => ({
        ...prev,
        ImageFileName: file.name
      }));
    }
  };

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    try {
      // Convert string inputs to numbers
      const submitData = {
        pH: parseFloat(formData.pH),
        TDS: parseFloat(formData.TDS),
        Turbidity: parseFloat(formData.Turbidity),
        Temperature: formData.Temperature ? parseFloat(formData.Temperature) : null,
        Location: formData.Location || 'Unknown',
        Coordinates: formData.Coordinates || null,
        Odor: formData.Odor,
        VisualColor: formData.VisualColor,
        ImageFileName: formData.ImageFileName || null,
        imageDataUrl: null
      };

      // If image file exists, convert to data URL
      if (imageFile) {
        const reader = new FileReader();
        await new Promise((resolve, reject) => {
          reader.onload = () => {
            submitData.imageDataUrl = reader.result;
            resolve();
          };
          reader.onerror = reject;
          reader.readAsDataURL(imageFile);
        });
      }

      // Call parent component's onSubmit
      const response = await onSubmit(submitData);

      if (response.success) {
        setSuccessMessage('Water sample submitted successfully!');
        // Reset form
        setFormData({
          pH: '',
          TDS: '',
          Turbidity: '',
          Temperature: '',
          Location: '',
          Coordinates: '',
          Odor: 'None',
          VisualColor: 'Clear',
          ImageFileName: ''
        });
        setImageFile(null);

        // Clear success message after 4 seconds
        setTimeout(() => setSuccessMessage(''), 4000);
      }
    } catch (error) {
      setErrors({ submit: error.message });
    }
  };

  /**
   * Reset form to initial state
   */
  const handleReset = () => {
    setFormData({
      pH: '',
      TDS: '',
      Turbidity: '',
      Temperature: '',
      Location: '',
      Coordinates: '',
      Odor: 'None',
      VisualColor: 'Clear',
      ImageFileName: ''
    });
    setImageFile(null);
    setErrors({});
    setSuccessMessage('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8 max-w-2xl border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Record Water Sample</h2>

      {/* Success Message */}
      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 text-green-800 rounded-lg">
          {successMessage.replace('✓', '')}
        </div>
      )}

      {/* Submission Error */}
      {errors.submit && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
          Error: {errors.submit}
        </div>
      )}

      {/* Main Parameters Section */}
      <fieldset className="mb-8">
        <legend className="text-lg font-semibold text-gray-700 mb-4">
          Sensor Readings (Required)
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* pH Input */}
          <div>
            <label htmlFor="pH" className="block text-sm font-medium text-gray-700 mb-2">
              pH Level <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="pH"
              name="pH"
              step="0.1"
              min="0"
              max="14"
              value={formData.pH}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                errors.pH
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              placeholder="e.g., 7.2"
              disabled={isLoading}
            />
            {errors.pH && (
              <p className="text-red-500 text-xs mt-1">{errors.pH}</p>
            )}
          </div>

          {/* TDS Input */}
          <div>
            <label htmlFor="TDS" className="block text-sm font-medium text-gray-700 mb-2">
              TDS (mg/L) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="TDS"
              name="TDS"
              step="1"
              min="0"
              value={formData.TDS}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                errors.TDS
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              placeholder="e.g., 250"
              disabled={isLoading}
            />
            {errors.TDS && (
              <p className="text-red-500 text-xs mt-1">{errors.TDS}</p>
            )}
          </div>

          {/* Turbidity Input */}
          <div>
            <label htmlFor="Turbidity" className="block text-sm font-medium text-gray-700 mb-2">
              Turbidity (NTU) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="Turbidity"
              name="Turbidity"
              step="0.1"
              min="0"
              value={formData.Turbidity}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                errors.Turbidity
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              placeholder="e.g., 2.5"
              disabled={isLoading}
            />
            {errors.Turbidity && (
              <p className="text-red-500 text-xs mt-1">{errors.Turbidity}</p>
            )}
          </div>

          {/* Temperature Input (Optional) */}
          <div>
            <label htmlFor="Temperature" className="block text-sm font-medium text-gray-700 mb-2">
              Temperature (°C) <span className="text-gray-400">(Optional)</span>
            </label>
            <input
              type="number"
              id="Temperature"
              name="Temperature"
              step="0.1"
              value={formData.Temperature}
              onChange={handleInputChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition ${
                errors.Temperature
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              placeholder="e.g., 25"
              disabled={isLoading}
            />
            {errors.Temperature && (
              <p className="text-red-500 text-xs mt-1">{errors.Temperature}</p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Location Section */}
      <fieldset className="mb-8">
        <legend className="text-lg font-semibold text-gray-700 mb-4">
          Location Details
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Location Name */}
          <div>
            <label htmlFor="Location" className="block text-sm font-medium text-gray-700 mb-2">
              Location Name
            </label>
            <input
              type="text"
              id="Location"
              name="Location"
              value={formData.Location}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="e.g., Well Point A"
              disabled={isLoading}
            />
          </div>

          {/* Coordinates */}
          <div>
            <label htmlFor="Coordinates" className="block text-sm font-medium text-gray-700 mb-2">
              GPS Coordinates
            </label>
            <input
              type="text"
              id="Coordinates"
              name="Coordinates"
              value={formData.Coordinates}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              placeholder="e.g., 40.7128,-74.0060"
              disabled={isLoading}
            />
          </div>
        </div>
      </fieldset>

      {/* Observation Section */}
      <fieldset className="mb-8">
        <legend className="text-lg font-semibold text-gray-700 mb-4">
          Visual & Olfactory Observations
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Odor Dropdown */}
          <div>
            <label htmlFor="Odor" className="block text-sm font-medium text-gray-700 mb-2">
              Odor
            </label>
            <select
              id="Odor"
              name="Odor"
              value={formData.Odor}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              disabled={isLoading}
            >
              <option value="None">None</option>
              <option value="Earthy">Earthy</option>
              <option value="Chemical">Chemical</option>
              <option value="Rotten">Rotten</option>
            </select>
          </div>

          {/* Visual Color Dropdown */}
          <div>
            <label htmlFor="VisualColor" className="block text-sm font-medium text-gray-700 mb-2">
              Visual Color
            </label>
            <select
              id="VisualColor"
              name="VisualColor"
              value={formData.VisualColor}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              disabled={isLoading}
            >
              <option value="Clear">Clear</option>
              <option value="Yellowish">Yellowish</option>
              <option value="Dark Brown">Dark Brown</option>
              <option value="Green/Algae">Green/Algae</option>
            </select>
          </div>
        </div>

        {/* Algae Alert */}
        {formData.VisualColor === 'Green/Algae' && (
          <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-800 rounded">
            <p className="font-semibold">Alert</p>
            <p>High Algae Content Detected (Manual Check Required)</p>
          </div>
        )}
      </fieldset>

      {/* Image Upload */}
      <fieldset className="mb-8">
        <legend className="text-lg font-semibold text-gray-700 mb-4">
          Image Capture
        </legend>

        <div>
          <label htmlFor="imageFile" className="block text-sm font-medium text-gray-700 mb-2">
            Water Sample Photo (from smartphone)
          </label>
          <div className="flex items-center justify-center border border-dashed border-gray-300 rounded-lg p-6 hover:border-gray-400 transition">
            <input
              type="file"
              id="imageFile"
              accept="image/*"
              onChange={handleFileChange}
              className="cursor-pointer"
              disabled={isLoading}
            />
          </div>
          {imageFile && (
            <p className="text-sm text-gray-600 mt-2">
              Selected: {imageFile.name}
            </p>
          )}
        </div>
      </fieldset>

      {/* Form Actions */}
      <div className="flex gap-4 justify-end">
        <button
          type="reset"
          onClick={handleReset}
          className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition disabled:opacity-50"
          disabled={isLoading}
        >
          Reset
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="animate-spin">Loading...</span>
            </>
          ) : (
            'Submit Sample'
          )}
        </button>
      </div>
    </form>
  );
}
