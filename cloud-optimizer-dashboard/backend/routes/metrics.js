const express = require('express');
const ResourceMetric = require('../models/ResourceMetric');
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

// Get metrics for an application
router.get('/:applicationId', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { timeRange = 24, limit = 100 } = req.query;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const startDate = new Date();
    startDate.setHours(startDate.getHours() - parseInt(timeRange));

    const metrics = await ResourceMetric.find({
      applicationId,
      timestamp: { $gte: startDate }
    })
    .sort({ timestamp: -1 })
    .limit(parseInt(limit));

    res.json({ metrics });

  } catch (error) {
    console.error('Get metrics error:', error);
    res.status(500).json({ error: 'Failed to get metrics' });
  }
});

// Get aggregated metrics
router.get('/:applicationId/aggregated', authenticateToken, async (req, res) => {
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

    const aggregatedMetrics = await ResourceMetric.getAggregatedMetrics(
      applicationId,
      parseInt(timeRange)
    );

    res.json({ aggregatedMetrics: aggregatedMetrics[0] || {} });

  } catch (error) {
    console.error('Get aggregated metrics error:', error);
    res.status(500).json({ error: 'Failed to get aggregated metrics' });
  }
});

// Add new metric (for real-time updates)
router.post('/:applicationId', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const metricData = req.body;

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const metric = new ResourceMetric({
      applicationId,
      ...metricData
    });

    await metric.save();

    // Emit real-time update via Socket.io
    const { io } = require('../server');
    io.to(`app-${applicationId}`).emit('metric-update', metric);

    res.status(201).json({
      message: 'Metric added successfully',
      metric
    });

  } catch (error) {
    console.error('Add metric error:', error);
    res.status(500).json({ error: 'Failed to add metric' });
  }
});

// Get efficiency analysis
router.get('/:applicationId/efficiency', authenticateToken, async (req, res) => {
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

    const startDate = new Date();
    startDate.setHours(startDate.getHours() - parseInt(timeRange));

    const metrics = await ResourceMetric.find({
      applicationId,
      timestamp: { $gte: startDate }
    }).sort({ timestamp: -1 });

    if (metrics.length === 0) {
      return res.json({ efficiency: null });
    }

    // Calculate efficiency scores
    const efficiencyScores = metrics.map(metric => ({
      timestamp: metric.timestamp,
      score: metric.getEfficiencyScore(),
      needsOptimization: metric.needsOptimization()
    }));

    const averageEfficiency = efficiencyScores.reduce((sum, item) => sum + item.score, 0) / efficiencyScores.length;

    res.json({
      efficiency: {
        average: Math.round(averageEfficiency),
        scores: efficiencyScores,
        recommendations: generateEfficiencyRecommendations(metrics)
      }
    });

  } catch (error) {
    console.error('Get efficiency error:', error);
    res.status(500).json({ error: 'Failed to get efficiency analysis' });
  }
});

// Get cost analysis
router.get('/:applicationId/cost', authenticateToken, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { timeRange = 30 } = req.query; // Default to 30 days

    // Verify user owns the application
    const application = await Application.findOne({
      _id: applicationId,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(timeRange));

    const metrics = await ResourceMetric.find({
      applicationId,
      timestamp: { $gte: startDate }
    }).sort({ timestamp: 1 });

    // Group by day for cost analysis
    const dailyCosts = {};
    metrics.forEach(metric => {
      const date = metric.timestamp.toISOString().split('T')[0];
      if (!dailyCosts[date]) {
        dailyCosts[date] = {
          total: 0,
          compute: 0,
          storage: 0,
          network: 0,
          other: 0
        };
      }
      dailyCosts[date].total += metric.cost.current;
      dailyCosts[date].compute += metric.cost.breakdown.compute;
      dailyCosts[date].storage += metric.cost.breakdown.storage;
      dailyCosts[date].network += metric.cost.breakdown.network;
      dailyCosts[date].other += metric.cost.breakdown.other;
    });

    const costAnalysis = {
      totalCost: Object.values(dailyCosts).reduce((sum, day) => sum + day.total, 0),
      averageDailyCost: Object.values(dailyCosts).reduce((sum, day) => sum + day.total, 0) / Object.keys(dailyCosts).length,
      dailyBreakdown: dailyCosts,
      costTrend: calculateCostTrend(Object.values(dailyCosts).map(day => day.total)),
      recommendations: generateCostRecommendations(metrics, application)
    };

    res.json({ costAnalysis });

  } catch (error) {
    console.error('Get cost analysis error:', error);
    res.status(500).json({ error: 'Failed to get cost analysis' });
  }
});

// Helper functions
function generateEfficiencyRecommendations(metrics) {
  const recommendations = [];
  
  const avgCpu = metrics.reduce((sum, m) => sum + m.cpu.usage, 0) / metrics.length;
  const avgMemory = metrics.reduce((sum, m) => sum + m.memory.usage, 0) / metrics.length;
  const avgCost = metrics.reduce((sum, m) => sum + m.cost.current, 0) / metrics.length;

  if (avgCpu > 80) {
    recommendations.push({
      type: 'cpu',
      severity: 'high',
      message: 'High CPU usage detected. Consider scaling up or optimizing code.',
      impact: 'Performance degradation possible'
    });
  }

  if (avgMemory > 80) {
    recommendations.push({
      type: 'memory',
      severity: 'high',
      message: 'High memory usage detected. Check for memory leaks or increase allocation.',
      impact: 'Potential crashes or slow performance'
    });
  }

  if (avgCost > 50) {
    recommendations.push({
      type: 'cost',
      severity: 'medium',
      message: 'High daily cost detected. Review resource allocation and usage patterns.',
      impact: 'Increased operational costs'
    });
  }

  return recommendations;
}

function calculateCostTrend(dailyCosts) {
  if (dailyCosts.length < 2) return 'stable';
  
  const recent = dailyCosts.slice(-7).reduce((sum, cost) => sum + cost, 0) / 7;
  const previous = dailyCosts.slice(-14, -7).reduce((sum, cost) => sum + cost, 0) / 7;
  
  const change = ((recent - previous) / previous) * 100;
  
  if (change > 10) return 'increasing';
  if (change < -10) return 'decreasing';
  return 'stable';
}

function generateCostRecommendations(metrics, application) {
  const recommendations = [];
  
  const avgCost = metrics.reduce((sum, m) => sum + m.cost.current, 0) / metrics.length;
  const budget = application.costSettings.budget;

  if (avgCost > budget * 0.8) {
    recommendations.push({
      type: 'budget',
      severity: 'high',
      message: `Daily cost ($${avgCost.toFixed(2)}) is approaching budget limit ($${budget})`,
      action: 'Review resource allocation and consider optimizations'
    });
  }

  return recommendations;
}

module.exports = router; 