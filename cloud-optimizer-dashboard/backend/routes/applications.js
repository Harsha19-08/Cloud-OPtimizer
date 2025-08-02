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

// Get all applications for current user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const applications = await Application.find({ owner: req.user.userId })
      .select('name description cloudProvider status environment lastDeployment isOptimized')
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ error: 'Failed to get applications' });
  }
});

// Get single application by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ application });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ error: 'Failed to get application' });
  }
});

// Create new application
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      name,
      description,
      cloudProvider,
      deploymentUrl,
      repositoryUrl,
      environment,
      resources,
      costSettings,
      monitoring
    } = req.body;

    const application = new Application({
      name,
      description,
      owner: req.user.userId,
      cloudProvider,
      deploymentUrl,
      repositoryUrl,
      environment,
      resources,
      costSettings,
      monitoring
    });

    await application.save();

    res.status(201).json({
      message: 'Application created successfully',
      application
    });

  } catch (error) {
    console.error('Create application error:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
});

// Update application
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (key !== '_id' && key !== 'owner') {
        application[key] = req.body[key];
      }
    });

    await application.save();

    res.json({
      message: 'Application updated successfully',
      application
    });

  } catch (error) {
    console.error('Update application error:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// Delete application
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json({ message: 'Application deleted successfully' });

  } catch (error) {
    console.error('Delete application error:', error);
    res.status(500).json({ error: 'Failed to delete application' });
  }
});

// Get application summary with metrics
router.get('/:id/summary', authenticateToken, async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    // Get recent metrics (last 24 hours)
    const ResourceMetric = require('../models/ResourceMetric');
    const recentMetrics = await ResourceMetric.find({
      applicationId: req.params.id,
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
    }).sort({ timestamp: -1 }).limit(100);

    const summary = {
      application: application.getSummary(),
      metrics: {
        total: recentMetrics.length,
        latest: recentMetrics[0] || null,
        average: recentMetrics.length > 0 ? {
          cpu: recentMetrics.reduce((sum, m) => sum + m.cpu.usage, 0) / recentMetrics.length,
          memory: recentMetrics.reduce((sum, m) => sum + m.memory.usage, 0) / recentMetrics.length,
          cost: recentMetrics.reduce((sum, m) => sum + m.cost.current, 0) / recentMetrics.length
        } : null
      }
    };

    res.json({ summary });

  } catch (error) {
    console.error('Get application summary error:', error);
    res.status(500).json({ error: 'Failed to get application summary' });
  }
});

// Update application monitoring settings
router.put('/:id/monitoring', authenticateToken, async (req, res) => {
  try {
    const { monitoring } = req.body;
    const application = await Application.findOne({
      _id: req.params.id,
      owner: req.user.userId
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    application.monitoring = { ...application.monitoring, ...monitoring };
    await application.save();

    res.json({
      message: 'Monitoring settings updated successfully',
      monitoring: application.monitoring
    });

  } catch (error) {
    console.error('Update monitoring error:', error);
    res.status(500).json({ error: 'Failed to update monitoring settings' });
  }
});

module.exports = router; 