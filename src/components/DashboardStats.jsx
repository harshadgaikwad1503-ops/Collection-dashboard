export default function DashboardStats() {
  // Static demo stats that are always shown
  const stats = [
    { label: 'Total Patients Today', value: '127', change: '+12%', trend: 'up' },
    { label: 'Home Collections', value: '34', change: '+8%', trend: 'up' },
    { label: 'Reports Generated', value: '89', change: '+15%', trend: 'up' },
    { label: 'Average TAT', value: '2.4h', change: '-5%', trend: 'down' },
    { label: 'Collection Centers', value: '4', change: '0%', trend: 'stable' },
    { label: 'Active Staff', value: '18', change: '+2', trend: 'up' }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
      default: return '📊';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      case 'stable': return 'text-gray-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Today's Overview</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-500">Live Data</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="text-2xl mb-2">{getTrendIcon(stat.trend)}</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-xs text-gray-600 mb-2">{stat.label}</div>
            <div className={`text-xs font-medium ${getTrendColor(stat.trend)}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
          <span>🔵 Demo metrics included</span>
        </div>
      </div>
    </div>
  );
}