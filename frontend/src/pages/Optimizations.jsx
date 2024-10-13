import { useState } from 'react';
import { Zap, TrendingUp, TrendingDown, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const Optimizations = () => {
  const [optimizations] = useState([
    {
      id: '1',
      title: 'Implement Redis Caching',
      description: 'Add Redis caching layer to reduce database load and improve response times',
      category: 'Performance',
      impact: 'high',
      costSavings: 25,
      performanceGain: 40,
      status: 'implemented',
      appliedAt: '2 days ago'
    },
    {
      id: '2',
      title: 'Optimize Database Queries',
      description: 'Add indexes and optimize slow queries to reduce database response time',
      category: 'Database',
      impact: 'medium',
      costSavings: 15,
      performanceGain: 25,
      status: 'pending',
      appliedAt: null
    },
    {
      id: '3',
      title: 'Auto-scaling Configuration',
      description: 'Configure auto-scaling rules to handle traffic spikes efficiently',
      category: 'Infrastructure',
      impact: 'high',
      costSavings: 30,
      performanceGain: 50,
      status: 'implemented',
      appliedAt: '1 week ago'
    },
    {
      id: '4',
      title: 'Code Refactoring',
      description: 'Refactor inefficient loops and optimize memory usage',
      category: 'Code',
      impact: 'medium',
      costSavings: 10,
      performanceGain: 20,
      status: 'in-progress',
      appliedAt: null
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'implemented':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'pending':
        return <AlertTriangle className="w-5 h-5 text-blue-500" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Optimizations</h1>
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
          <Zap size={16} />
          <span>New Optimization</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Optimizations</p>
              <p className="text-2xl font-bold text-foreground">{optimizations.length}</p>
            </div>
            <Zap className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Implemented</p>
              <p className="text-2xl font-bold text-foreground">
                {optimizations.filter(o => o.status === 'implemented').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Savings</p>
              <p className="text-2xl font-bold text-foreground">
                ${optimizations.reduce((sum, o) => sum + o.costSavings, 0)}
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-card p-6 rounded-lg border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Performance Gain</p>
              <p className="text-2xl font-bold text-foreground">
                {Math.round(optimizations.reduce((sum, o) => sum + o.performanceGain, 0) / optimizations.length)}%
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-500" />
          </div>
        </div>
      </div>

      {/* Optimizations List */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Optimization Suggestions</h2>
        <div className="space-y-4">
          {optimizations.map((optimization) => (
            <div key={optimization.id} className="border border-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-foreground">{optimization.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getImpactColor(optimization.impact)}`}>
                      {optimization.impact} impact
                    </span>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                      {optimization.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{optimization.description}</p>
                </div>
                <div className="flex items-center space-x-2">
                  {getStatusIcon(optimization.status)}
                  <span className="text-sm text-muted-foreground capitalize">
                    {optimization.status}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center p-3 bg-muted rounded-md">
                  <p className="text-sm text-muted-foreground">Cost Savings</p>
                  <p className="text-lg font-semibold text-green-600">{optimization.costSavings}%</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-md">
                  <p className="text-sm text-muted-foreground">Performance Gain</p>
                  <p className="text-lg font-semibold text-blue-600">{optimization.performanceGain}%</p>
                </div>
                <div className="text-center p-3 bg-muted rounded-md">
                  <p className="text-sm text-muted-foreground">Status</p>
                  <p className="text-lg font-semibold text-foreground capitalize">{optimization.status}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-4">
                  {optimization.status === 'pending' && (
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                      Implement
                    </button>
                  )}
                  {optimization.status === 'in-progress' && (
                    <button className="px-4 py-2 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition-colors">
                      Continue
                    </button>
                  )}
                  <button className="px-4 py-2 border border-border rounded-md hover:bg-accent transition-colors">
                    View Details
                  </button>
                </div>
                {optimization.appliedAt && (
                  <span className="text-sm text-muted-foreground">
                    Applied {optimization.appliedAt}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Impact Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Cost Impact</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Before Optimization</span>
              <span className="text-sm font-medium text-foreground">$2,500/month</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">After Optimization</span>
              <span className="text-sm font-medium text-foreground">$1,875/month</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-sm font-medium text-green-600">Total Savings</span>
              <span className="text-sm font-bold text-green-600">$625/month</span>
            </div>
          </div>
        </div>

        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Performance Impact</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Response Time</span>
              <span className="text-sm font-medium text-foreground">-40%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Throughput</span>
              <span className="text-sm font-medium text-foreground">+60%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Error Rate</span>
              <span className="text-sm font-medium text-foreground">-25%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Optimizations; 