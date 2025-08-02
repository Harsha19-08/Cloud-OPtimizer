import { useState, useEffect } from 'react';
import { 
  Activity, 
  Server, 
  DollarSign, 
  TrendingUp,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useSocket } from '../contexts/SocketContext';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const { socket, isConnected } = useSocket();
  const [metrics, setMetrics] = useState({
    cpu: [],
    memory: [],
    cost: [],
    performance: []
  });
  const [overview, setOverview] = useState({
    totalApplications: 0,
    activeOptimizations: 0,
    monthlyCost: 0,
    efficiencyScore: 0
  });

  useEffect(() => {
    if (socket) {
      socket.on('metrics-update', (data) => {
        setMetrics(prev => ({
          ...prev,
          [data.type]: [...prev[data.type], data.value].slice(-20)
        }));
      });

      socket.on('overview-update', (data) => {
        setOverview(data);
      });

      return () => {
        socket.off('metrics-update');
        socket.off('overview-update');
      };
    }
  }, [socket]);

  const overviewCards = [
    {
      title: 'Total Applications',
      value: overview.totalApplications,
      icon: Server,
      color: 'bg-blue-500',
      change: '+2 this week'
    },
    {
      title: 'Active Optimizations',
      value: overview.activeOptimizations,
      icon: TrendingUp,
      color: 'bg-green-500',
      change: '+5 this month'
    },
    {
      title: 'Monthly Cost',
      value: `$${overview.monthlyCost.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '-12% vs last month'
    },
    {
      title: 'Efficiency Score',
      value: `${overview.efficiencyScore}%`,
      icon: Activity,
      color: 'bg-purple-500',
      change: '+8% improvement'
    }
  ];

  const alerts = [
    {
      type: 'warning',
      message: 'High CPU usage detected in app-001',
      time: '2 minutes ago'
    },
    {
      type: 'success',
      message: 'Optimization applied successfully',
      time: '5 minutes ago'
    },
    {
      type: 'warning',
      message: 'Memory usage approaching limit',
      time: '10 minutes ago'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <div className="flex items-center space-x-2">
          <div className={cn(
            "w-2 h-2 rounded-full",
            isConnected ? "bg-green-500" : "bg-red-500"
          )} />
          <span className="text-sm text-muted-foreground">
            {isConnected ? 'Live Updates' : 'Offline'}
          </span>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewCards.map((card, index) => (
          <div key={index} className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {card.value}
                </p>
                <p className="text-xs text-green-600">
                  {card.change}
                </p>
              </div>
              <div className={cn("p-3 rounded-full", card.color)}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CPU Usage Chart */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            CPU Usage
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={metrics.cpu}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.3} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Memory Usage Chart */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Memory Usage
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={metrics.memory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.3} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Analysis */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Cost Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics.cost}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="service" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cost" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Metrics */}
        <div className="bg-card p-6 rounded-lg border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Performance Score
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={metrics.performance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#8b5cf6" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="bg-card p-6 rounded-lg border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Recent Alerts
        </h3>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 rounded-md bg-muted">
              {alert.type === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-yellow-500" />
              ) : (
                <CheckCircle className="w-5 h-5 text-green-500" />
              )}
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {alert.message}
                </p>
                <p className="text-xs text-muted-foreground">
                  {alert.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 