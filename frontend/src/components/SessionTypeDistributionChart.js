import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import Card from './Card';

const SessionTypeDistributionChart = ({ sessions = [] }) => {
  // Calculate distribution of sessions by type
  const typeMap = {};
  const typeColors = {
    'theory': '#6366f1',
    'practice': '#8b5cf6',
    'revision': '#ec4899',
    'practical': '#f43f5e',
    'calculation': '#f97316'
  };

  sessions.forEach(session => {
    if (session.sessionType) {
      typeMap[session.sessionType] = (typeMap[session.sessionType] || 0) + 1;
    }
  });

  const chartData = Object.entries(typeMap).map(([type, count]) => ({
    name: type.charAt(0).toUpperCase() + type.slice(1),
    type: type,
    count: count,
    color: typeColors[type]
  })).sort((a, b) => b.count - a.count);

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Study Session Types Distribution
      </h3>

      {chartData.length > 0 ? (
        <div className="space-y-8">
          {/* Pie Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Distribution by Type
            </h4>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, count }) => `${name}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Session Count by Type
            </h4>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4">
            {chartData.map((item) => (
              <div key={item.type} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center gap-2 mb-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.name}
                  </span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {item.count}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="h-300 flex items-center justify-center text-gray-400">
          No session data available. Start logging sessions to see the distribution!
        </div>
      )}
    </Card>
  );
};

export default SessionTypeDistributionChart;
