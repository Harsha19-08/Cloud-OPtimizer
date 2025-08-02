import { useState } from 'react';
import { Upload, Code, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

const Analysis = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisResults] = useState([
    {
      id: '1',
      fileName: 'app.js',
      complexity: 'High',
      issues: 5,
      suggestions: 3,
      status: 'completed',
      lastAnalyzed: '2 hours ago'
    },
    {
      id: '2',
      fileName: 'database.js',
      complexity: 'Medium',
      issues: 2,
      suggestions: 1,
      status: 'completed',
      lastAnalyzed: '1 hour ago'
    },
    {
      id: '3',
      fileName: 'api.js',
      complexity: 'Low',
      issues: 0,
      suggestions: 2,
      status: 'completed',
      lastAnalyzed: '30 minutes ago'
    }
  ]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Code Analysis</h1>
      </div>

      {/* File Upload Section */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Upload Code for Analysis</h2>
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
          <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground mb-4">
            Drag and drop your code files here, or click to browse
          </p>
          <input
            type="file"
            accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c"
            onChange={handleFileUpload}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors cursor-pointer"
          >
            Choose Files
          </label>
          {selectedFile && (
            <p className="mt-4 text-sm text-foreground">
              Selected: {selectedFile.name}
            </p>
          )}
        </div>
      </div>

      {/* Analysis Results */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Recent Analysis Results</h2>
        <div className="space-y-4">
          {analysisResults.map((result) => (
            <div key={result.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                  <Code className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{result.fileName}</h3>
                  <p className="text-sm text-muted-foreground">
                    Complexity: {result.complexity} • {result.lastAnalyzed}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Issues</p>
                  <p className="font-medium text-foreground">{result.issues}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Suggestions</p>
                  <p className="font-medium text-foreground">{result.suggestions}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {result.status === 'completed' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : result.status === 'processing' ? (
                    <Clock className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-muted-foreground capitalize">
                    {result.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Common Issues Found</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted rounded-md">
              <span className="text-sm text-foreground">Inefficient loops</span>
              <span className="text-sm text-muted-foreground">3 instances</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-md">
              <span className="text-sm text-foreground">Memory leaks</span>
              <span className="text-sm text-muted-foreground">2 instances</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-md">
              <span className="text-sm text-foreground">Unused variables</span>
              <span className="text-sm text-muted-foreground">5 instances</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Optimization Suggestions</h3>
          <div className="space-y-3">
            <div className="p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-800 font-medium">Use async/await instead of callbacks</p>
              <p className="text-xs text-green-600 mt-1">Potential 15% performance improvement</p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800 font-medium">Implement caching strategy</p>
              <p className="text-xs text-blue-600 mt-1">Potential 25% cost reduction</p>
            </div>
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-md">
              <p className="text-sm text-purple-800 font-medium">Optimize database queries</p>
              <p className="text-xs text-purple-600 mt-1">Potential 30% response time improvement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis; 