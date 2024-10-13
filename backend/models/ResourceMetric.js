const mongoose = require('mongoose');

const resourceMetricSchema = new mongoose.Schema({
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Application',
    required: true
  },
  timestamp: {
    type: Date,
    required: true,
    default: Date.now
  },
  cpu: {
    usage: { type: Number, required: true, min: 0, max: 100 },
    load: { type: Number, default: 0 },
    cores: { type: Number, default: 1 }
  },
  memory: {
    usage: { type: Number, required: true, min: 0, max: 100 },
    used: { type: Number, default: 0 }, // in MB
    total: { type: Number, default: 0 }, // in MB
    available: { type: Number, default: 0 } // in MB
  },
  network: {
    bytesIn: { type: Number, default: 0 },
    bytesOut: { type: Number, default: 0 },
    packetsIn: { type: Number, default: 0 },
    packetsOut: { type: Number, default: 0 }
  },
  storage: {
    used: { type: Number, default: 0 }, // in GB
    total: { type: Number, default: 0 }, // in GB
    iops: { type: Number, default: 0 }
  },
  cost: {
    current: { type: Number, required: true, default: 0 },
    currency: { type: String, default: 'USD' },
    breakdown: {
      compute: { type: Number, default: 0 },
      storage: { type: Number, default: 0 },
      network: { type: Number, default: 0 },
      other: { type: Number, default: 0 }
    }
  },
  performance: {
    responseTime: { type: Number, default: 0 }, // in milliseconds
    throughput: { type: Number, default: 0 }, // requests per second
    errorRate: { type: Number, default: 0 }, // percentage
    availability: { type: Number, default: 100 } // percentage
  },
  instances: {
    running: { type: Number, default: 1 },
    healthy: { type: Number, default: 1 },
    unhealthy: { type: Number, default: 0 }
  },
  alerts: [{
    type: { type: String, enum: ['cpu', 'memory', 'cost', 'performance'] },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'] },
    message: String,
    threshold: Number,
    currentValue: Number,
    timestamp: { type: Date, default: Date.now }
  }],
  metadata: {
    region: String,
    instanceType: String,
    cloudProvider: String,
    tags: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Indexes for efficient querying
resourceMetricSchema.index({ applicationId: 1, timestamp: -1 });
resourceMetricSchema.index({ timestamp: -1 });
resourceMetricSchema.index({ 'cost.current': -1 });

// TTL index to automatically delete old metrics (keep 30 days)
resourceMetricSchema.index({ timestamp: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });

// Method to calculate efficiency score
resourceMetricSchema.methods.getEfficiencyScore = function() {
  const cpuEfficiency = Math.max(0, 100 - this.cpu.usage);
  const memoryEfficiency = Math.max(0, 100 - this.memory.usage);
  const costEfficiency = this.cost.current > 0 ? Math.min(100, 1000 / this.cost.current) : 100;
  
  return Math.round((cpuEfficiency + memoryEfficiency + costEfficiency) / 3);
};

// Method to check if metrics indicate optimization needed
resourceMetricSchema.methods.needsOptimization = function() {
  const thresholds = {
    cpu: 80,
    memory: 80,
    cost: 100, // daily cost threshold
    responseTime: 1000 // ms
  };
  
  return {
    cpu: this.cpu.usage > thresholds.cpu,
    memory: this.memory.usage > thresholds.memory,
    cost: this.cost.current > thresholds.cost,
    performance: this.performance.responseTime > thresholds.responseTime,
    overall: this.cpu.usage > thresholds.cpu || 
             this.memory.usage > thresholds.memory || 
             this.cost.current > thresholds.cost ||
             this.performance.responseTime > thresholds.responseTime
  };
};

// Static method to get aggregated metrics
resourceMetricSchema.statics.getAggregatedMetrics = async function(applicationId, timeRange) {
  const startDate = new Date();
  startDate.setHours(startDate.getHours() - timeRange);
  
  return await this.aggregate([
    { $match: { applicationId: mongoose.Types.ObjectId(applicationId), timestamp: { $gte: startDate } } },
    { $group: {
      _id: null,
      avgCpuUsage: { $avg: '$cpu.usage' },
      avgMemoryUsage: { $avg: '$memory.usage' },
      avgCost: { $avg: '$cost.current' },
      avgResponseTime: { $avg: '$performance.responseTime' },
      maxCpuUsage: { $max: '$cpu.usage' },
      maxMemoryUsage: { $max: '$memory.usage' },
      maxCost: { $max: '$cost.current' },
      totalCost: { $sum: '$cost.current' },
      metricCount: { $sum: 1 }
    }}
  ]);
};

module.exports = mongoose.model('ResourceMetric', resourceMetricSchema); 