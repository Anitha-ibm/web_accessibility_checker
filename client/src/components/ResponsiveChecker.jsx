import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, Maximize, RefreshCw, Download, Eye, Search, Play, Loader2 } from 'lucide-react';
import { checkResponsive } from '../services/api';
import ResponsiveResults from './ResponsiveResults';

const ResponsiveChecker = ({ url: initialUrl }) => {
  const [url, setUrl] = useState(initialUrl || '');
  const [activeDevice, setActiveDevice] = useState('desktop');
  const [isLoading, setIsLoading] = useState(false);
  const [orientation, setOrientation] = useState('portrait');
  const [customWidth, setCustomWidth] = useState('');
  const [customHeight, setCustomHeight] = useState('');
  const [showCustom, setShowCustom] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [testing, setTesting] = useState(false);
  const [error, setError] = useState('');

  const devices = {
    mobile: {
      name: 'Mobile',
      icon: Smartphone,
      sizes: {
        portrait: { width: 375, height: 667, label: 'iPhone SE' },
        landscape: { width: 667, height: 375, label: 'iPhone SE' }
      }
    },
    tablet: {
      name: 'Tablet',
      icon: Tablet,
      sizes: {
        portrait: { width: 768, height: 1024, label: 'iPad' },
        landscape: { width: 1024, height: 768, label: 'iPad' }
      }
    },
    desktop: {
      name: 'Desktop',
      icon: Monitor,
      sizes: {
        portrait: { width: 1920, height: 1080, label: 'Full HD' },
        landscape: { width: 1920, height: 1080, label: 'Full HD' }
      }
    },
    custom: {
      name: 'Custom',
      icon: Maximize,
      sizes: {
        portrait: { width: parseInt(customWidth) || 800, height: parseInt(customHeight) || 600, label: 'Custom' },
        landscape: { width: parseInt(customHeight) || 600, height: parseInt(customWidth) || 800, label: 'Custom' }
      }
    }
  };

  const currentDevice = devices[activeDevice];
  const currentSize = currentDevice.sizes[orientation];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleScreenshot = async () => {
    try {
      alert('Screenshot functionality would capture the current view');
    } catch (error) {
      console.error('Screenshot failed:', error);
    }
  };

  const toggleOrientation = () => {
    setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
  };

  const handleCustomSize = () => {
    if (customWidth && customHeight) {
      setActiveDevice('custom');
      setShowCustom(false);
    }
  };

  const handleRunTests = async () => {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      setError('Please enter a valid URL (including http:// or https://)');
      return;
    }

    setError('');
    setTesting(true);
    setTestResults(null);

    try {
      const results = await checkResponsive(url);
      setTestResults(results);
    } catch (err) {
      setError(err.message || 'Failed to run responsive tests');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <Eye className="w-6 h-6 mr-2 text-blue-600" />
            Responsive View Checker
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleRefresh}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Refresh"
              disabled={isLoading || !url}
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={handleScreenshot}
              className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Take Screenshot"
              disabled={!url}
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* URL Input */}
        <div className="mb-6">
          <label htmlFor="responsive-url-input" className="block text-sm font-medium text-gray-700 mb-2">
            Enter Webpage URL
          </label>
          <div className="flex space-x-2">
            <input
              id="responsive-url-input"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              disabled={testing}
            />
            <button
              onClick={handleRunTests}
              disabled={!url || testing}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2 font-medium"
            >
              {testing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Testing...</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Run Tests</span>
                </>
              )}
            </button>
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600">{error}</p>
          )}
          <p className="mt-2 text-sm text-gray-600">
            Click "Run Tests" to automatically test across all viewports (Mobile, Tablet, Laptop, Desktop)
          </p>
        </div>

        {/* Testing Progress */}
        {testing && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-6">
            <div className="flex items-center space-x-3">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-800">Running Comprehensive Tests...</h3>
                <p className="text-sm text-gray-600">Testing across 9 different viewports. This may take a minute.</p>
              </div>
            </div>
          </div>
        )}

        {/* Manual Preview Section */}
        {!testing && !testResults && (
          <>
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Manual Preview</h3>
              
              {/* Device Selector */}
              <div className="flex flex-wrap gap-2 mb-4">
                {Object.entries(devices).map(([key, device]) => {
                  const Icon = device.icon;
                  const isActive = activeDevice === key;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        if (key === 'custom') {
                          setShowCustom(true);
                        } else {
                          setActiveDevice(key);
                          setShowCustom(false);
                        }
                      }}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{device.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Size Input */}
              {showCustom && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Custom Dimensions</h3>
                  <div className="flex items-center space-x-3">
                    <input
                      type="number"
                      placeholder="Width (px)"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                    <span className="text-gray-600">×</span>
                    <input
                      type="number"
                      placeholder="Height (px)"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                    <button
                      onClick={handleCustomSize}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}

              {/* Orientation Toggle */}
              {activeDevice !== 'desktop' && (
                <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium text-gray-700">Orientation:</span>
                  <button
                    onClick={toggleOrientation}
                    className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm font-medium capitalize">{orientation}</span>
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Device Info */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    <strong>Device:</strong> {currentSize.label}
                  </span>
                  <span className="text-gray-600">
                    <strong>Size:</strong> {currentSize.width} × {currentSize.height}px
                  </span>
                </div>
              </div>

              {/* Preview Frame */}
              <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center min-h-[600px]">
                {!url ? (
                  <div className="text-center">
                    <Eye className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No URL Entered</h3>
                    <p className="text-gray-600">Enter a URL above to preview it across different viewports</p>
                  </div>
                ) : (
                  <div
                    className="bg-white rounded-lg shadow-2xl overflow-hidden transition-all duration-300"
                    style={{
                      width: `${Math.min(currentSize.width, 1200)}px`,
                      height: `${Math.min(currentSize.height, 800)}px`,
                      maxWidth: '100%'
                    }}
                  >
                    {isLoading ? (
                      <div className="w-full h-full flex items-center justify-center bg-gray-50">
                        <RefreshCw className="w-12 h-12 animate-spin text-blue-600" />
                      </div>
                    ) : (
                      <iframe
                        src={url}
                        title="Responsive Preview"
                        className="w-full h-full border-0"
                        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Responsive Tips */}
        {!testing && !testResults && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <Eye className="w-5 h-5 mr-2 text-blue-600" />
              Responsive Design Tips
            </h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Ensure content is readable at all viewport sizes</li>
              <li>• Test touch targets are at least 44×44px on mobile</li>
              <li>• Verify navigation works on smaller screens</li>
              <li>• Check that images scale appropriately</li>
              <li>• Test form inputs are easily accessible on mobile</li>
            </ul>
          </div>
        )}
      </div>

      {/* Test Results */}
      {testResults && <ResponsiveResults results={testResults} />}
    </div>
  );
};

export default ResponsiveChecker;

// Made with Bob