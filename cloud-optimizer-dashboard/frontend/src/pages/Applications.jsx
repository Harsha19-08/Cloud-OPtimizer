import { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Server } from 'lucide-react';

const Applications = () => {
  const [applications] = useState([
    {
      id: '1',
      name: 'E-commerce Platform',
      provider: 'AWS',
      status: 'running',
      cost: 1250.50,
      cpu: 75,
      memory: 60,
      lastUpdated: '2 minutes ago'
    },
    {
      id: '2',
      name: 'API Gateway',
      provider: 'Azure',
      status: 'running',
      cost: 890.25,
      cpu: 45,
      memory: 80,
      lastUpdated: '5 minutes ago'
    },
    {
      id: '3',
      name: 'Database Cluster',
      provider: 'GCP',
      status: 'warning',
      cost: 2100.75,
      cpu: 95,
      memory: 90,
      lastUpdated: '1 minute ago'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Applications</h1>
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
          <Plus size={16} />
          <span>Add Application</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search applications..."
            className="w-full pl-10 pr-4 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 border border-border rounded-md hover:bg-accent transition-colors">
          <Filter size={16} />
          <span>Filter</span>
        </button>
      </div>

      {/* Applications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app) => (
          <div key={app.id} className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{app.name}</h3>
                <p className="text-sm text-muted-foreground">{app.provider}</p>
              </div>
              <button className="p-1 hover:bg-accent rounded-md">
                <MoreVertical size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  app.status === 'running' ? 'bg-green-100 text-green-800' :
                  app.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {app.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Monthly Cost</span>
                <span className="text-sm font-medium text-foreground">${app.cost}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">CPU Usage</span>
                  <span className="text-sm font-medium text-foreground">{app.cpu}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      app.cpu > 80 ? 'bg-red-500' : app.cpu > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${app.cpu}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Memory Usage</span>
                  <span className="text-sm font-medium text-foreground">{app.memory}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      app.memory > 80 ? 'bg-red-500' : app.memory > 60 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${app.memory}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-muted-foreground">Last updated</span>
                <span className="text-xs text-muted-foreground">{app.lastUpdated}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {applications.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Server className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">No applications found</h3>
          <p className="text-muted-foreground mb-4">
            Get started by adding your first cloud application
          </p>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
            Add Application
          </button>
        </div>
      )}
    </div>
  );
};

export default Applications; 