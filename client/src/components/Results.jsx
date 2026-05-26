import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Copy, Image, Palette, Tag, Keyboard, FileCode } from 'lucide-react';
import IssueCard from './IssueCard';

const Results = ({ results }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [copiedHtml, setCopiedHtml] = useState(false);

  if (!results) return null;

  const { issues, summary, correctedHtml } = results;

  const tabs = [
    { id: 'all', label: 'All Issues', icon: AlertTriangle },
    { id: 'altText', label: 'Alt Text', icon: Image, count: issues.altText?.length || 0 },
    { id: 'contrast', label: 'Contrast', icon: Palette, count: issues.contrast?.length || 0 },
    { id: 'labels', label: 'Labels', icon: Tag, count: issues.labels?.length || 0 },
    { id: 'keyboard', label: 'Keyboard', icon: Keyboard, count: issues.keyboard?.length || 0 },
  ];

  const getAllIssues = () => {
    return [
      ...(issues.altText || []),
      ...(issues.contrast || []),
      ...(issues.labels || []),
      ...(issues.keyboard || [])
    ];
  };

  const getFilteredIssues = () => {
    if (activeTab === 'all') {
      return getAllIssues();
    }
    return issues[activeTab] || [];
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(correctedHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  const filteredIssues = getFilteredIssues();

  return (
    <div className="mt-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Issues</p>
              <p className="text-3xl font-bold text-gray-800">{summary.totalIssues}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Critical</p>
              <p className="text-3xl font-bold text-gray-800">{summary.critical}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Warnings</p>
              <p className="text-3xl font-bold text-gray-800">{summary.warnings}</p>
            </div>
            <AlertTriangle className="w-12 h-12 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Success Message */}
      {summary.totalIssues === 0 && (
        <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-6 flex items-center space-x-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
          <div>
            <h3 className="text-xl font-bold text-green-800">Great Job!</h3>
            <p className="text-green-700">No accessibility issues found. This page appears to be accessible!</p>
          </div>
        </div>
      )}

      {/* Tabs */}
      {summary.totalIssues > 0 && (
        <>
          <div className="bg-white rounded-lg shadow-md mb-6">
            <div className="flex flex-wrap border-b">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                      isActive
                        ? 'border-b-2 border-blue-500 text-blue-600'
                        : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        isActive ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Issues List */}
            <div className="p-6">
              {filteredIssues.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
                  <p>No issues found in this category!</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-gray-600 mb-4">
                    Showing {filteredIssues.length} issue{filteredIssues.length !== 1 ? 's' : ''}
                  </p>
                  {filteredIssues.map((issue, index) => (
                    <IssueCard key={index} issue={issue} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Corrected HTML Section */}
          {correctedHtml && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <FileCode className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-gray-800">Corrected HTML Snippet</h3>
                </div>
                <button
                  onClick={handleCopyHtml}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  aria-label="Copy corrected HTML"
                >
                  {copiedHtml ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedHtml ? 'Copied!' : 'Copy HTML'}</span>
                </button>
              </div>
              <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
                <code>{correctedHtml}</code>
              </pre>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Results;

// Made with Bob
