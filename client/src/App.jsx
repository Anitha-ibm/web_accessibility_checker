import React, { useState } from 'react';
import { Search, Loader2, AlertCircle, Eye, Sparkles, Monitor, Upload } from 'lucide-react';
import { checkAccessibility, checkFile } from './services/api';
import Results from './components/Results';
import ResponsiveChecker from './components/ResponsiveChecker';

function App() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('accessibility'); // 'accessibility' or 'responsive'
  const [selectedFile, setSelectedFile] = useState(null);
  const [checkMode, setCheckMode] = useState('url'); // 'url' or 'file'

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (checkMode === 'url') {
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
      setLoading(true);
      setResults(null);

      try {
        const data = await checkAccessibility(url);
        setResults(data);
      } catch (err) {
        setError(err.message || 'Failed to check accessibility');
      } finally {
        setLoading(false);
      }
    } else {
      // File mode
      if (!selectedFile) {
        setError('Please select an HTML file');
        return;
      }

      setError('');
      setLoading(true);
      setResults(null);

      try {
        const data = await checkFile(selectedFile);
        setResults(data);
      } catch (err) {
        setError(err.message || 'Failed to check file');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type === 'text/html' || file.name.endsWith('.html')) {
        setSelectedFile(file);
        setError('');
      } else {
        setError('Please select an HTML file');
        setSelectedFile(null);
      }
    }
  };

  const handleExampleUrl = (exampleUrl) => {
    setUrl(exampleUrl);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <Eye className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Accessibility Checker</h1>
              <p className="text-sm text-gray-600">WCAG Compliance Tool with AI-Powered Suggestions & Responsive View Checker</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('accessibility')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'accessibility'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Eye className="w-5 h-5" />
              <span>Accessibility Checker</span>
            </button>
            <button
              onClick={() => setActiveTab('responsive')}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeTab === 'responsive'
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Monitor className="w-5 h-5" />
              <span>Responsive View Checker</span>
            </button>
          </div>
        </div>

        {/* Accessibility Checker Tab */}
        {activeTab === 'accessibility' && (
          <>
            {/* Search Form */}
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              {/* Mode Toggle */}
              <div className="flex space-x-2 mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setCheckMode('url');
                    setSelectedFile(null);
                    setError('');
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    checkMode === 'url'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Search className="w-5 h-5" />
                  <span>Check URL</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCheckMode('file');
                    setUrl('');
                    setError('');
                  }}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    checkMode === 'file'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload HTML File</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {checkMode === 'url' ? (
                  <div>
                    <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-2">
                      Enter Webpage URL
                    </label>
                    <div className="flex space-x-2">
                      <input
                        id="url-input"
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                        disabled={loading}
                      />
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2 font-medium"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Checking...</span>
                          </>
                        ) : (
                          <>
                            <Search className="w-5 h-5" />
                            <span>Check</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="file-input" className="block text-sm font-medium text-gray-700 mb-2">
                      Upload HTML File
                    </label>
                    <div className="flex space-x-2">
                      <div className="flex-1">
                        <input
                          id="file-input"
                          type="file"
                          accept=".html,text/html"
                          onChange={handleFileChange}
                          className="hidden"
                          disabled={loading}
                        />
                        <label
                          htmlFor="file-input"
                          className="flex items-center justify-center w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                        >
                          <Upload className="w-5 h-5 mr-2 text-gray-400" />
                          <span className="text-gray-600">
                            {selectedFile ? selectedFile.name : 'Click to select HTML file'}
                          </span>
                        </label>
                      </div>
                      <button
                        type="submit"
                        disabled={loading || !selectedFile}
                        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2 font-medium"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>Checking...</span>
                          </>
                        ) : (
                          <>
                            <Search className="w-5 h-5" />
                            <span>Check</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      Upload an HTML file to check its accessibility. Max file size: 5MB
                    </p>
                  </div>
                )}

                {/* Example URLs */}
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm text-gray-600">Try examples:</span>
                  <button
                    type="button"
                    onClick={() => handleExampleUrl('https://example.com')}
                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                    disabled={loading}
                  >
                    example.com
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExampleUrl('https://www.w3.org')}
                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                    disabled={loading}
                  >
                    w3.org
                  </button>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="flex items-center space-x-2 text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="text-sm">{error}</p>
                  </div>
                )}
              </form>

              {/* Features List */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2 text-yellow-500" />
                  What We Check:
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Missing Alt Text</p>
                      <p className="text-xs text-gray-600">Images without descriptive alt attributes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Low Contrast</p>
                      <p className="text-xs text-gray-600">Text with insufficient color contrast</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Missing Labels</p>
                      <p className="text-xs text-gray-600">Form inputs without accessible labels</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">Keyboard Issues</p>
                      <p className="text-xs text-gray-600">Elements not accessible via keyboard</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <Loader2 className="w-16 h-16 animate-spin text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Analyzing Webpage...</h3>
                <p className="text-gray-600">This may take a few moments</p>
              </div>
            )}

            {/* Results */}
            {!loading && results && <Results results={results} />}
          </>
        )}

        {/* Responsive View Checker Tab */}
        {activeTab === 'responsive' && (
          <ResponsiveChecker url={url} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Built with React, Node.js, Puppeteer, and Google Gemini AI
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

// Made with Bob
