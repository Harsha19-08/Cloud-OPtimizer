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

// Get optimization suggestions for an application
router.get('/:applicationId/suggestions', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status = 'all' } = req.query;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Get optimization suggestions from analysis
    const suggestions = await getOptimizationSuggestions(applicationId, status);

    res.json({ suggestions });

  } catch (error) {
    console.error('Get optimization suggestions error:', error);
    res.status(500).json({ error: 'Failed to get optimization suggestions' });
  }
});

// Create new optimization suggestion
router.post('/:applicationId/suggestions', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { type, severity, issue, suggestion, estimatedImprovement, codeSection } = req.body;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const newSuggestion = {
      id: generateId(),
      type,
      severity,
      issue,
      suggestion,
      estimatedImprovement,
      codeSection,
      status: 'pending',
      createdAt: new Date(),
      implementedAt: null,
      impact: null
    };

    // Store suggestion (in a real app, you'd save to database)
    const suggestions = await getOptimizationSuggestions(applicationId);
    suggestions.push(newSuggestion);

    res.status(201).json({
      message: 'Optimization suggestion created',
      suggestion: newSuggestion
    });

  } catch (error) {
    console.error('Create optimization suggestion error:', error);
    res.status(500).json({ error: 'Failed to create optimization suggestion' });
  }
});

// Update optimization suggestion status
router.put('/:applicationId/suggestions/:suggestionId', authenticateToken, async (req, res) => {
  try {
    const { applicationId, suggestionId } = req.params;
    const { status, impact, notes } = req.body;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Update suggestion status
    const suggestions = await getOptimizationSuggestions(applicationId);
    const suggestion = suggestions.find(s => s.id === suggestionId);

    if (!suggestion) {
      return res.status(404).json({ error: 'Suggestion not found' });
    }

    suggestion.status = status;
    if (status === 'implemented') {
      suggestion.implementedAt = new Date();
      suggestion.impact = impact;
    }
    if (notes) {
      suggestion.notes = notes;
    }

    res.json({
      message: 'Optimization suggestion updated',
      suggestion
    });

  } catch (error) {
    console.error('Update optimization suggestion error:', error);
    res.status(500).json({ error: 'Failed to update optimization suggestion' });
  }
});

// Get optimization impact analysis
router.get('/:applicationId/impact', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { timeRange = 30 } = req.query;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Get implemented optimizations
    const suggestions = await getOptimizationSuggestions(applicationId, 'implemented');
    const impactAnalysis = await analyzeOptimizationImpact(applicationId, suggestions, timeRange);

    res.json({ impactAnalysis });

  } catch (error) {
    console.error('Get optimization impact error:', error);
    res.status(500).json({ error: 'Failed to get optimization impact' });
  }
});

// Get optimization recommendations
router.get('/:applicationId/recommendations', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { priority = 'all' } = req.query;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Get current metrics for recommendations
    const ResourceMetric = require('../models/ResourceMetric');
    const recentMetrics = await ResourceMetric.find({
      applicationId,
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    }).sort({ timestamp: -1 }).limit(10);

    const recommendations = generateOptimizationRecommendations(application, recentMetrics, priority);

    res.json({ recommendations });

  } catch (error) {
    console.error('Get optimization recommendations error:', error);
    res.status(500).json({ error: 'Failed to get optimization recommendations' });
  }
});

// Helper functions
async function getOptimizationSuggestions(applicationId, status = 'all') {
  // In a real application, this would query a database
  // For now, return mock data
  const mockSuggestions = [
    {
      id: 'opt-001',
      type: 'performance',
      severity: 'high',
      issue: 'Nested loops detected in data processing',
      suggestion: 'Replace nested loops with more efficient algorithms or use map/reduce operations',
      estimatedImprovement: '30-50% performance improvement',
      codeSection: 'src/utils/dataProcessor.js:45-67',
      status: 'pending',
      createdAt: new Date('2024-01-15'),
      implementedAt: null,
      impact: null
    },
    {
      id: 'opt-002',
      type: 'memory',
      severity: 'medium',
      issue: 'Potential memory leaks in event handlers',
      suggestion: 'Ensure event listeners are properly removed when components unmount',
      estimatedImprovement: '15-25% memory reduction',
      codeSection: 'src/components/DataTable.jsx:23-45',
      status: 'implemented',
      createdAt: new Date('2024-01-10'),
      implementedAt: new Date('2024-01-12'),
      impact: {
        memoryReduction: 20,
        performanceImprovement: 10,
        costSavings: 15
      }
    },
    {
      id: 'opt-003',
      type: 'complexity',
      severity: 'low',
      issue: 'High cyclomatic complexity in main function',
      suggestion: 'Break down complex function into smaller, more manageable functions',
      estimatedImprovement: 'Improved maintainability and testability',
      codeSection: 'src/services/apiService.js:78-120',
      status: 'pending',
      createdAt: new Date('2024-01-08'),
      implementedAt: null,
      impact: null
    }
  ];

  if (status === 'all') {
    return mockSuggestions;
  }

  return mockSuggestions.filter(suggestion => suggestion.status === status);
}

async function analyzeOptimizationImpact(applicationId, suggestions, timeRange) {
  // In a real application, this would analyze actual metrics
  const impactAnalysis = {
    totalOptimizations: suggestions.length,
    implementedOptimizations: suggestions.filter(s => s.status === 'implemented').length,
    averageImpact: {
      performanceImprovement: 15,
      memoryReduction: 12,
      costSavings: 18
    },
    impactByType: {
      performance: {
        count: suggestions.filter(s => s.type === 'performance').length,
        averageImprovement: 25
      },
      memory: {
        count: suggestions.filter(s => s.type === 'memory').length,
        averageReduction: 20
      },
      complexity: {
        count: suggestions.filter(s => s.type === 'complexity').length,
        averageImprovement: 10
      }
    },
    timeline: generateImpactTimeline(suggestions, timeRange)
  };

  return impactAnalysis;
}

function generateImpactTimeline(suggestions, timeRange) {
  const timeline = [];
  const implementedSuggestions = suggestions.filter(s => s.status === 'implemented');

  implementedSuggestions.forEach(suggestion => {
    timeline.push({
      date: suggestion.implementedAt,
      type: suggestion.type,
      impact: suggestion.impact,
      description: suggestion.issue
    });
  });

  return timeline.sort((a, b) => new Date(a.date) - new Date(b.date));
}

function generateOptimizationRecommendations(application, metrics, priority) {
  const recommendations = [];

  if (metrics.length === 0) {
    return recommendations;
  }

  // Calculate averages
  const avgCpu = metrics.reduce((sum, m) => sum + m.cpu.usage, 0) / metrics.length;
  const avgMemory = metrics.reduce((sum, m) => sum + m.memory.usage, 0) / metrics.length;
  const avgCost = metrics.reduce((sum, m) => sum + m.cost.current, 0) / metrics.length;

  // CPU-based recommendations
  if (avgCpu > 80) {
    recommendations.push({
      id: 'rec-cpu-001',
      type: 'performance',
      priority: 'high',
      title: 'High CPU Usage Detected',
      description: 'Your application is using more than 80% CPU on average',
      suggestion: 'Consider implementing caching, optimizing algorithms, or scaling horizontally',
      estimatedImpact: '20-40% CPU reduction',
      urgency: 'immediate'
    });
  }

  // Memory-based recommendations
  if (avgMemory > 80) {
    recommendations.push({
      id: 'rec-mem-001',
      type: 'memory',
      priority: 'high',
      title: 'High Memory Usage Detected',
      description: 'Your application is using more than 80% memory on average',
      suggestion: 'Check for memory leaks, optimize data structures, or increase memory allocation',
      estimatedImpact: '15-30% memory reduction',
      urgency: 'immediate'
    });
  }

  // Cost-based recommendations
  if (avgCost > application.costSettings.budget * 0.8) {
    recommendations.push({
      id: 'rec-cost-001',
      type: 'cost',
      priority: 'medium',
      title: 'Approaching Budget Limit',
      description: `Daily cost ($${avgCost.toFixed(2)}) is approaching budget limit ($${application.costSettings.budget})`,
      suggestion: 'Review resource allocation, implement auto-scaling, or optimize resource usage',
      estimatedImpact: '10-25% cost reduction',
      urgency: 'soon'
    });
  }

  // Performance-based recommendations
  const avgResponseTime = metrics.reduce((sum, m) => sum + m.performance.responseTime, 0) / metrics.length;
  if (avgResponseTime > 1000) {
    recommendations.push({
      id: 'rec-perf-001',
      type: 'performance',
      priority: 'medium',
      title: 'Slow Response Times',
      description: 'Average response time is over 1 second',
      suggestion: 'Optimize database queries, implement caching, or use CDN for static assets',
      estimatedImpact: '30-50% response time improvement',
      urgency: 'soon'
    });
  }

  // Filter by priority if specified
  if (priority !== 'all') {
    return recommendations.filter(rec => rec.priority === priority);
  }

  return recommendations;
}

function generateId() {
  return 'opt-' + Math.random().toString(36).substr(2, 9);
}

module.exports = router; 