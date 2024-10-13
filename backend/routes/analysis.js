const express = require('express');
const Application = require('../models/Application');
const router = express.Router();

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const jwt = require('jsonwebtoken');
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Analyze code complexity
router.post('/:applicationId/complexity', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { code, language = 'javascript' } = req.body;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Analyze code complexity
    const analysis = await analyzeCodeComplexity(code, language);

    res.json({
      message: 'Code analysis completed',
      analysis
    });

  } catch (error) {
    console.error('Code analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze code' });
  }
});

// Get code optimization suggestions
router.post('/:applicationId/optimize', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { code, language = 'javascript', focus = 'all' } = req.body;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Generate optimization suggestions
    const suggestions = await generateOptimizationSuggestions(code, language, focus);

    res.json({
      message: 'Optimization suggestions generated',
      suggestions
    });

  } catch (error) {
    console.error('Optimization error:', error);
    res.status(500).json({ error: 'Failed to generate optimization suggestions' });
  }
});

// Get performance analysis
router.get('/:applicationId/performance', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { timeRange = 24 } = req.query;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Get performance metrics
    const ResourceMetric = require('../models/ResourceMetric');
    const startDate = new Date();
    startDate.setHours(startDate.getHours() - parseInt(timeRange));

    const metrics = await ResourceMetric.find({
      applicationId,
      timestamp: { $gte: startDate }
    }).sort({ timestamp: -1 });

    const performanceAnalysis = analyzePerformance(metrics);

    res.json({
      performance: performanceAnalysis
    });

  } catch (error) {
    console.error('Performance analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze performance' });
  }
});

// Helper functions
async function analyzeCodeComplexity(code, language) {
  const analysis = {
    cyclomaticComplexity: calculateCyclomaticComplexity(code),
    linesOfCode: code.split('\n').length,
    functions: countFunctions(code, language),
    variables: countVariables(code, language),
    nestedLevels: calculateNestedLevels(code),
    memoryUsage: estimateMemoryUsage(code, language),
    cpuIntensive: detectCPUIntensiveOperations(code, language),
    databaseQueries: analyzeDatabaseQueries(code, language),
    overallScore: 0
  };

  // Calculate overall complexity score
  analysis.overallScore = calculateOverallScore(analysis);

  return analysis;
}

function calculateCyclomaticComplexity(code) {
  const complexity = {
    total: 1, // Base complexity
    details: {
      ifStatements: 0,
      forLoops: 0,
      whileLoops: 0,
      switchCases: 0,
      catchBlocks: 0,
      logicalOperators: 0
    }
  };

  const lines = code.split('\n');
  
  lines.forEach(line => {
    const trimmedLine = line.trim();
    
    if (trimmedLine.includes('if ') || trimmedLine.includes('else if')) {
      complexity.total++;
      complexity.details.ifStatements++;
    }
    if (trimmedLine.includes('for ')) {
      complexity.total++;
      complexity.details.forLoops++;
    }
    if (trimmedLine.includes('while ')) {
      complexity.total++;
      complexity.details.whileLoops++;
    }
    if (trimmedLine.includes('switch ')) {
      complexity.total++;
      complexity.details.switchCases++;
    }
    if (trimmedLine.includes('catch ')) {
      complexity.total++;
      complexity.details.catchBlocks++;
    }
    if (trimmedLine.includes('&&') || trimmedLine.includes('||')) {
      complexity.total++;
      complexity.details.logicalOperators++;
    }
  });

  return complexity;
}

function countFunctions(code, language) {
  const functionPatterns = {
    javascript: /function\s+\w+\s*\(|const\s+\w+\s*=\s*\(|let\s+\w+\s*=\s*\(|var\s+\w+\s*=\s*\(|=>\s*{/g,
    python: /def\s+\w+\s*\(/g,
    java: /public\s+\w+\s+\w+\s*\(|private\s+\w+\s+\w+\s*\(|protected\s+\w+\s+\w+\s*\(/g
  };

  const pattern = functionPatterns[language] || functionPatterns.javascript;
  const matches = code.match(pattern);
  
  return matches ? matches.length : 0;
}

function countVariables(code, language) {
  const variablePatterns = {
    javascript: /(const|let|var)\s+\w+/g,
    python: /^\s*\w+\s*=/gm,
    java: /(int|String|double|float|boolean|long)\s+\w+/g
  };

  const pattern = variablePatterns[language] || variablePatterns.javascript;
  const matches = code.match(pattern);
  
  return matches ? matches.length : 0;
}

function calculateNestedLevels(code) {
  let maxNesting = 0;
  let currentNesting = 0;
  
  for (let char of code) {
    if (char === '{') {
      currentNesting++;
      maxNesting = Math.max(maxNesting, currentNesting);
    } else if (char === '}') {
      currentNesting--;
    }
  }
  
  return maxNesting;
}

function estimateMemoryUsage(code, language) {
  // Simple estimation based on code patterns
  let estimatedMemory = 0;
  
  // Count potential memory allocations
  const allocations = code.match(/new\s+\w+|Array\(|Object\(|\[\]|\{\}/g);
  if (allocations) {
    estimatedMemory += allocations.length * 100; // 100 bytes per allocation
  }
  
  // Count string literals
  const strings = code.match(/"[^"]*"|'[^']*'/g);
  if (strings) {
    estimatedMemory += strings.reduce((sum, str) => sum + str.length, 0);
  }
  
  return estimatedMemory;
}

function detectCPUIntensiveOperations(code, language) {
  const cpuIntensivePatterns = [
    /for\s*\([^)]*\)\s*\{[^}]*for\s*\([^)]*\)/g, // Nested loops
    /while\s*\([^)]*\)\s*\{[^}]*while\s*\([^)]*\)/g, // Nested while loops
    /\.forEach\s*\([^)]*\)\s*\.forEach/g, // Nested forEach
    /\.map\s*\([^)]*\)\s*\.map/g, // Nested map
    /\.filter\s*\([^)]*\)\s*\.filter/g, // Nested filter
    /setInterval|setTimeout/g, // Timers
    /JSON\.parse|JSON\.stringify/g, // JSON operations
    /\.sort\(/g, // Sorting operations
  ];

  const issues = [];
  
  cpuIntensivePatterns.forEach((pattern, index) => {
    const matches = code.match(pattern);
    if (matches) {
      issues.push({
        type: getCPUIntensiveType(index),
        count: matches.length,
        severity: matches.length > 2 ? 'high' : 'medium'
      });
    }
  });

  return issues;
}

function getCPUIntensiveType(index) {
  const types = [
    'nested_loops',
    'nested_while_loops',
    'nested_array_operations',
    'nested_map_operations',
    'nested_filter_operations',
    'timers',
    'json_operations',
    'sorting_operations'
  ];
  return types[index] || 'unknown';
}

function analyzeDatabaseQueries(code, language) {
  const queryPatterns = {
    javascript: [
      /\.find\(/g,
      /\.findOne\(/g,
      /\.aggregate\(/g,
      /\.update\(/g,
      /\.insert\(/g,
      /\.delete\(/g,
      /SELECT|INSERT|UPDATE|DELETE/gi
    ],
    python: [
      /\.query\./g,
      /\.filter\(/g,
      /\.all\(/g,
      /\.first\(/g,
      /SELECT|INSERT|UPDATE|DELETE/gi
    ]
  };

  const patterns = queryPatterns[language] || queryPatterns.javascript;
  const queries = [];

  patterns.forEach(pattern => {
    const matches = code.match(pattern);
    if (matches) {
      queries.push({
        type: pattern.source.replace(/[.*+?^${}()|[\]\\]/g, ''),
        count: matches.length
      });
    }
  });

  return queries;
}

function calculateOverallScore(analysis) {
  let score = 100;

  // Reduce score based on complexity factors
  if (analysis.cyclomaticComplexity.total > 10) {
    score -= 20;
  }
  if (analysis.nestedLevels > 5) {
    score -= 15;
  }
  if (analysis.cpuIntensive.length > 3) {
    score -= 25;
  }
  if (analysis.databaseQueries.length > 5) {
    score -= 10;
  }

  return Math.max(0, score);
}

async function generateOptimizationSuggestions(code, language, focus) {
  const suggestions = [];

  // Analyze based on focus area
  if (focus === 'all' || focus === 'performance') {
    suggestions.push(...generatePerformanceSuggestions(code, language));
  }
  
  if (focus === 'all' || focus === 'memory') {
    suggestions.push(...generateMemorySuggestions(code, language));
  }
  
  if (focus === 'all' || focus === 'complexity') {
    suggestions.push(...generateComplexitySuggestions(code, language));
  }

  return suggestions;
}

function generatePerformanceSuggestions(code, language) {
  const suggestions = [];
  
  // Check for nested loops
  if (code.match(/for\s*\([^)]*\)\s*\{[^}]*for\s*\([^)]*\)/g)) {
    suggestions.push({
      type: 'performance',
      severity: 'high',
      issue: 'Nested loops detected',
      suggestion: 'Consider using more efficient algorithms or breaking down into smaller functions',
      estimatedImprovement: '20-50% performance improvement'
    });
  }

  // Check for inefficient array operations
  if (code.match(/\.forEach\s*\([^)]*\)\s*\.forEach/g)) {
    suggestions.push({
      type: 'performance',
      severity: 'medium',
      issue: 'Nested array operations',
      suggestion: 'Use flatMap or reduce to combine operations',
      estimatedImprovement: '15-30% performance improvement'
    });
  }

  return suggestions;
}

function generateMemorySuggestions(code, language) {
  const suggestions = [];

  // Check for potential memory leaks
  if (code.match(/setInterval|setTimeout/g)) {
    suggestions.push({
      type: 'memory',
      severity: 'medium',
      issue: 'Timers detected',
      suggestion: 'Ensure timers are cleared when components unmount',
      estimatedImprovement: 'Prevent memory leaks'
    });
  }

  // Check for large object creation
  if (code.match(/new\s+\w+\([^)]*\)/g)) {
    suggestions.push({
      type: 'memory',
      severity: 'low',
      issue: 'Object instantiation',
      suggestion: 'Consider object pooling for frequently created objects',
      estimatedImprovement: '10-20% memory reduction'
    });
  }

  return suggestions;
}

function generateComplexitySuggestions(code, language) {
  const suggestions = [];

  // Check for high cyclomatic complexity
  const complexity = calculateCyclomaticComplexity(code);
  if (complexity.total > 10) {
    suggestions.push({
      type: 'complexity',
      severity: 'high',
      issue: 'High cyclomatic complexity',
      suggestion: 'Break down complex functions into smaller, more manageable functions',
      estimatedImprovement: 'Improved maintainability and testability'
    });
  }

  // Check for deep nesting
  const nesting = calculateNestedLevels(code);
  if (nesting > 5) {
    suggestions.push({
      type: 'complexity',
      severity: 'medium',
      issue: 'Deep nesting detected',
      suggestion: 'Extract nested conditions into separate functions or use early returns',
      estimatedImprovement: 'Improved readability and maintainability'
    });
  }

  return suggestions;
}

function analyzePerformance(metrics) {
  if (metrics.length === 0) {
    return { error: 'No metrics available' };
  }

  const avgResponseTime = metrics.reduce((sum, m) => sum + m.performance.responseTime, 0) / metrics.length;
  const avgThroughput = metrics.reduce((sum, m) => sum + m.performance.throughput, 0) / metrics.length;
  const avgErrorRate = metrics.reduce((sum, m) => sum + m.performance.errorRate, 0) / metrics.length;

  return {
    responseTime: {
      average: avgResponseTime,
      trend: avgResponseTime > 1000 ? 'poor' : avgResponseTime > 500 ? 'fair' : 'good'
    },
    throughput: {
      average: avgThroughput,
      trend: avgThroughput > 100 ? 'good' : avgThroughput > 50 ? 'fair' : 'poor'
    },
    errorRate: {
      average: avgErrorRate,
      trend: avgErrorRate < 1 ? 'good' : avgErrorRate < 5 ? 'fair' : 'poor'
    },
    recommendations: generatePerformanceRecommendations(avgResponseTime, avgThroughput, avgErrorRate)
  };
}

function generatePerformanceRecommendations(responseTime, throughput, errorRate) {
  const recommendations = [];

  if (responseTime > 1000) {
    recommendations.push({
      type: 'response_time',
      severity: 'high',
      message: 'High response time detected',
      suggestion: 'Optimize database queries and implement caching'
    });
  }

  if (throughput < 50) {
    recommendations.push({
      type: 'throughput',
      severity: 'medium',
      message: 'Low throughput detected',
      suggestion: 'Consider horizontal scaling or load balancing'
    });
  }

  if (errorRate > 5) {
    recommendations.push({
      type: 'error_rate',
      severity: 'high',
      message: 'High error rate detected',
      suggestion: 'Review error handling and implement proper logging'
    });
  }

  return recommendations;
}

module.exports = router; 