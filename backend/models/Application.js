const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  cloudProvider: {
    type: String,
    enum: ['aws', 'azure', 'gcp'],
    required: true
  },
  deploymentUrl: {
    type: String,
    required: true,
    trim: true
  },
  repositoryUrl: {
    type: String,
    trim: true
  },
  environment: {
    type: String,
    enum: ['development', 'staging', 'production'],
    default: 'development'
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active'
  },
  resources: {
    instances: {
      min: { type: Number, default: 1 },
      max: { type: Number, default: 10 },
      current: { type: Number, default: 1 }
    },
    cpu: {
      allocated: { type: Number, default: 1 },
      unit: { type: String, default: 'vCPU' }
    },
    memory: {
      allocated: { type: Number, default: 1024 },
      unit: { type: String, default: 'MB' }
    },
    storage: {
      allocated: { type: Number, default: 20 },
      unit: { type: String, default: 'GB' }
    }
  },
  costSettings: {
    budget: { type: Number, default: 100 },
    currency: { type: String, default: 'USD' },
    alertThreshold: { type: Number, default: 80 }
  },
  monitoring: {
    isEnabled: { type: Boolean, default: true },
    metrics: [{
      name: String,
      type: { type: String, enum: ['cpu', 'memory', 'network', 'cost'] },
      isActive: { type: Boolean, default: true }
    }],
    alertRules: [{
      metric: String,
      condition: { type: String, enum: ['gt', 'lt', 'eq'] },
      threshold: Number,
      action: { type: String, enum: ['email', 'scale', 'notification'] }
    }]
  },
  tags: [{
    key: String,
    value: String
  }],
  lastDeployment: {
    type: Date,
    default: Date.now
  },
  isOptimized: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient queries
applicationSchema.index({ owner: 1, status: 1 });
applicationSchema.index({ cloudProvider: 1, status: 1 });
applicationSchema.index({ 'monitoring.isEnabled': 1 });

// Virtual for current cost (to be calculated)
applicationSchema.virtual('currentCost').get(function() {
  // This will be calculated from metrics
  return 0;
});

// Method to get application summary
applicationSchema.methods.getSummary = function() {
  return {
    id: this._id,
    name: this.name,
    status: this.status,
    environment: this.environment,
    cloudProvider: this.cloudProvider,
    currentCost: this.currentCost,
    lastDeployment: this.lastDeployment,
    isOptimized: this.isOptimized
  };
};

module.exports = mongoose.model('Application', applicationSchema); 