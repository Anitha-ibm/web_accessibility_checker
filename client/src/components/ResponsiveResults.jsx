import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Download, Eye, Monitor } from 'lucide-react';

const ResponsiveResults = ({ results }) => {
  if (!results) return null;

  const { url, testDate, results: testResults, summary } = results;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pass':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'Fail':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'Error':
        return <AlertCircle className="w-6 h-6 text-orange-500" />;
      default:
        return <AlertCircle className="w-6 h-6 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pass':
        return 'bg-green-50 border-green-200';
      case 'Fail':
        return 'bg-red-50 border-red-200';
      case 'Error':
        return 'bg-orange-50 border-orange-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="mt-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Viewports</p>
              <p className="text-3xl font-bold text-gray-800">{summary.totalViewports}</p>
            </div>
            <Monitor className="w-12 h-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Passed</p>
              <p className="text-3xl font-bold text-gray-800">{summary.passed}</p>
            </div>
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Failed</p>
              <p className="text-3xl font-bold text-gray-800">{summary.failed}</p>
            </div>
            <XCircle className="w-12 h-12 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Issues</p>
              <p className="text-3xl font-bold text-gray-800">{summary.totalIssues}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Test Info */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Tested URL:</p>
            <p className="text-lg font-semibold text-gray-800 break-all">{url}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Test Date:</p>
            <p className="text-sm text-gray-800">{new Date(testDate).toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {summary.failed === 0 && summary.errors === 0 && (
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-6 flex items-center space-x-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
          <div>
            <h3 className="text-xl font-bold text-green-800">Excellent Responsive Design!</h3>
            <p className="text-green-700">All viewports passed without any issues.</p>
          </div>
        </div>
      )}

      {/* Results List */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Viewport Test Results</h3>
        
        {testResults.map((result, index) => (
          <div
            key={index}
            className={`rounded-lg border-2 p-6 ${getStatusColor(result.status)}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getStatusIcon(result.status)}
                <div>
                  <h4 className="text-lg font-bold text-gray-800">{result.viewport}</h4>
                  <p className="text-sm text-gray-600">{result.dimensions}</p>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  result.status === 'Pass'
                    ? 'bg-green-200 text-green-800'
                    : result.status === 'Fail'
                    ? 'bg-red-200 text-red-800'
                    : 'bg-orange-200 text-orange-800'
                }`}
              >
                {result.status}
              </span>
            </div>

            {/* Issues List */}
            {result.issues.length > 0 && (
              <div className="mb-4">
                <h5 className="font-semibold text-gray-800 mb-2">Issues Detected:</h5>
                <ul className="space-y-1">
                  {result.issues.map((issue, issueIndex) => (
                    <li key={issueIndex} className="flex items-start space-x-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span className="text-sm text-gray-700">{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Screenshot */}
            {result.screenshot && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-gray-800 flex items-center">
                    <Eye className="w-4 h-4 mr-2" />
                    Screenshot
                  </h5>
                  <a
                    href={`http://localhost:3001/${result.screenshot}`}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </a>
                </div>
                <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
                  <img
                    src={`http://localhost:3001/${result.screenshot}`}
                    alt={`Screenshot of ${result.viewport}`}
                    className="w-full h-auto"
                    style={{ maxHeight: '400px', objectFit: 'contain' }}
                  />
                </div>
              </div>
            )}

            {/* Timestamp */}
            <div className="mt-3 text-xs text-gray-500">
              Tested at: {new Date(result.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations */}
      {summary.failed > 0 && (
        <div className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-blue-600" />
            Recommendations
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Use CSS media queries to adjust layouts for different screen sizes</li>
            <li>• Set max-width: 100% on images to prevent overflow</li>
            <li>• Use flexible units (%, em, rem) instead of fixed pixels</li>
            <li>• Test with CSS Grid or Flexbox for responsive layouts</li>
            <li>• Implement a mobile-first design approach</li>
            <li>• Use viewport meta tag: {'<meta name="viewport" content="width=device-width, initial-scale=1" />'}</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResponsiveResults;

// Made with Bob