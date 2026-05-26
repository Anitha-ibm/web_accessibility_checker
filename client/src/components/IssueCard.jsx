import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Copy, ChevronDown, ChevronUp } from 'lucide-react';

const IssueCard = ({ issue }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getSeverityIcon = (severity) => {
    return severity === 'critical' ? (
      <AlertCircle className="w-5 h-5 text-red-600" />
    ) : (
      <AlertCircle className="w-5 h-5 text-yellow-600" />
    );
  };

  return (
    <div className={`border-2 rounded-lg p-4 mb-4 ${getSeverityColor(issue.severity)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          {getSeverityIcon(issue.severity)}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-semibold text-sm uppercase">{issue.type.replace(/_/g, ' ')}</span>
              <span className="text-xs px-2 py-1 bg-white rounded">{issue.element}</span>
            </div>
            <p className="text-sm mb-2">{issue.description}</p>
            <p className="text-xs text-gray-600 mb-2">
              <strong>Location:</strong> {issue.location}
            </p>
            {issue.wcagCriteria && (
              <p className="text-xs text-gray-600 mb-2">
                <strong>WCAG:</strong> {issue.wcagCriteria}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-2 p-1 hover:bg-white rounded transition-colors"
          aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
        >
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-3 border-t pt-3">
          {/* Current Code */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold">Current Code:</h4>
              <button
                onClick={() => handleCopy(issue.currentCode)}
                className="text-xs px-2 py-1 bg-white hover:bg-gray-100 rounded flex items-center space-x-1 transition-colors"
                aria-label="Copy current code"
              >
                {copied ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
            <pre className="bg-gray-800 text-gray-100 p-3 rounded text-xs overflow-x-auto">
              <code>{issue.currentCode}</code>
            </pre>
          </div>

          {/* AI Suggestion */}
          {issue.aiSuggestion && (
            <div>
              <h4 className="text-sm font-semibold mb-1">AI Suggestion:</h4>
              <div className="bg-white p-3 rounded text-sm">
                {issue.aiSuggestion}
              </div>
            </div>
          )}

          {/* Fixed Code */}
          {issue.fixedCode && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <h4 className="text-sm font-semibold">Fixed Code:</h4>
                <button
                  onClick={() => handleCopy(issue.fixedCode)}
                  className="text-xs px-2 py-1 bg-white hover:bg-gray-100 rounded flex items-center space-x-1 transition-colors"
                  aria-label="Copy fixed code"
                >
                  {copied ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
              <pre className="bg-green-800 text-green-100 p-3 rounded text-xs overflow-x-auto">
                <code>{issue.fixedCode}</code>
              </pre>
            </div>
          )}

          {/* Contrast Ratio Info */}
          {issue.contrastRatio && (
            <div className="bg-white p-3 rounded">
              <p className="text-sm">
                <strong>Contrast Ratio:</strong> {issue.contrastRatio}:1
              </p>
              <p className="text-sm">
                <strong>WCAG AA:</strong> {issue.meetsAA ? '✓ Pass' : '✗ Fail'}
              </p>
              <p className="text-sm">
                <strong>WCAG AAA:</strong> {issue.meetsAAA ? '✓ Pass' : '✗ Fail'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IssueCard;

// Made with Bob
