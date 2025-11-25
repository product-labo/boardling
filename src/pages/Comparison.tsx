import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Activity, DollarSign, Percent, Plus, X, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

// Mock data for similar projects
const availableProjects = [
  { id: 1, name: 'ZecWallet Pro', category: 'Privacy Wallet', users: 12500, selected: false },
  { id: 2, name: 'Nighthawk Wallet', category: 'Mobile Wallet', users: 8900, selected: false },
  { id: 3, name: 'Zcash DEX Alpha', category: 'DeFi', users: 15200, selected: false },
  { id: 4, name: 'ShieldSwap', category: 'DeFi', users: 6700, selected: false },
  { id: 5, name: 'ZecPay', category: 'Payment', users: 10400, selected: false },
  { id: 6, name: 'PrivacyBridge', category: 'Bridge', users: 5300, selected: false },
];

const Comparison: React.FC = () => {
  const [selectedProjects, setSelectedProjects] = useState<number[]>([1, 2]); // Default selections
  const [showProjectSelector, setShowProjectSelector] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showHistory, setShowHistory] = useState(false);

  // Comparison history - previously unlocked comparisons
  const comparisonHistory = [
    {
      id: 'comp-1',
      date: '2025-01-15',
      projectIds: [1, 2, 3],
      projectNames: ['ZecWallet Pro', 'Nighthawk Wallet', 'Zcash DEX Alpha'],
      status: 'unlocked',
    },
    {
      id: 'comp-2',
      date: '2025-01-10',
      projectIds: [2, 5],
      projectNames: ['Nighthawk Wallet', 'ZecPay'],
      status: 'unlocked',
    },
    {
      id: 'comp-3',
      date: '2025-01-05',
      projectIds: [1, 4, 6],
      projectNames: ['ZecWallet Pro', 'ShieldSwap', 'PrivacyBridge'],
      status: 'unlocked',
    },
    {
      id: 'comp-4',
      date: '2024-12-28',
      projectIds: [3, 5],
      projectNames: ['Zcash DEX Alpha', 'ZecPay'],
      status: 'unlocked',
    },
  ];

  const loadComparison = (projectIds: number[]) => {
    setSelectedProjects(projectIds);
    setShowHistory(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const yourProject = {
    name: 'Your Project',
    activeUsers: 5643,
    retention: 38,
    churn: 12,
    adoption: 52,
    avgFee: 22.05,
    growthRate: 15,
  };

  const benchmarkData = [
    { id: 1, name: 'ZecWallet Pro', activeUsers: 12500, retention: 42, churn: 10, adoption: 58, avgFee: 18.50, growthRate: 12 },
    { id: 2, name: 'Nighthawk Wallet', activeUsers: 8900, retention: 35, churn: 14, adoption: 48, avgFee: 24.30, growthRate: 18 },
    { id: 3, name: 'Zcash DEX Alpha', activeUsers: 15200, retention: 45, churn: 9, adoption: 62, avgFee: 28.75, growthRate: 22 },
    { id: 4, name: 'ShieldSwap', activeUsers: 6700, retention: 32, churn: 16, adoption: 44, avgFee: 19.80, growthRate: 10 },
    { id: 5, name: 'ZecPay', activeUsers: 10400, retention: 40, churn: 11, adoption: 54, avgFee: 21.20, growthRate: 14 },
    { id: 6, name: 'PrivacyBridge', activeUsers: 5300, retention: 30, churn: 18, adoption: 40, avgFee: 26.50, growthRate: 8 },
  ];

  const selectedBenchmarks = benchmarkData.filter((p) => selectedProjects.includes(p.id));

  const toggleProject = (id: number) => {
    if (selectedProjects.includes(id)) {
      setSelectedProjects(selectedProjects.filter((p) => p !== id));
    } else if (selectedProjects.length < 3) {
      setSelectedProjects([...selectedProjects, id]);
    }
  };

  const radarData = [
    {
      metric: 'Retention',
      'Your Project': yourProject.retention,
      ...selectedBenchmarks.reduce((acc, p) => ({ ...acc, [p.name]: p.retention }), {}),
    },
    {
      metric: 'Adoption',
      'Your Project': yourProject.adoption,
      ...selectedBenchmarks.reduce((acc, p) => ({ ...acc, [p.name]: p.adoption }), {}),
    },
    {
      metric: 'Growth',
      'Your Project': yourProject.growthRate,
      ...selectedBenchmarks.reduce((acc, p) => ({ ...acc, [p.name]: p.growthRate }), {}),
    },
    {
      metric: 'Low Churn',
      'Your Project': 100 - yourProject.churn,
      ...selectedBenchmarks.reduce((acc, p) => ({ ...acc, [p.name]: 100 - p.churn }), {}),
    },
  ];

  const filteredProjects = availableProjects.filter(
    (p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Peer Benchmarking</h1>
          <p className="text-gray-500">Compare your metrics against similar Zcash projects</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            History
          </button>
          <button
            onClick={() => setShowProjectSelector(!showProjectSelector)}
            className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Select Projects
          </button>
          <button className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800">
            Download Report
          </button>
        </div>
      </div>

      {/* Project Selector Modal */}
      {showProjectSelector && (
        <div className="bg-white p-6 rounded-xl border-2 border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Select Projects to Compare (Max 3)</h3>
            <button onClick={() => setShowProjectSelector(false)} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name or category..."
              className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                onClick={() => toggleProject(project.id)}
                disabled={!selectedProjects.includes(project.id) && selectedProjects.length >= 3}
                className={`p-4 rounded-lg border-2 text-left transition-all ${selectedProjects.includes(project.id)
                  ? 'border-black bg-gray-50'
                  : selectedProjects.length >= 3
                    ? 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                    : 'border-gray-200 hover:border-gray-400'
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-gray-900">{project.name}</p>
                    <p className="text-xs text-gray-500">{project.category}</p>
                    <p className="text-xs text-gray-600 mt-1">{project.users.toLocaleString()} users</p>
                  </div>
                  {selectedProjects.includes(project.id) && (
                    <div className="w-5 h-5 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            {selectedProjects.length}/3 projects selected
          </p>
        </div>
      )}

      {/* Comparison History Panel */}
      {showHistory && (
        <div className="bg-white p-6 rounded-xl border-2 border-gray-200 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Comparison History</h3>
              <p className="text-sm text-gray-500">Your previously unlocked comparisons</p>
            </div>
            <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {comparisonHistory.map((comparison) => (
              <button
                key={comparison.id}
                onClick={() => loadComparison(comparison.projectIds)}
                className="w-full p-4 rounded-lg border border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all text-left group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                        ✓ Unlocked
                      </span>
                      <span className="text-xs text-gray-500">
                        {new Date(comparison.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-1">
                      Compared with {comparison.projectNames.length} {comparison.projectNames.length === 1 ? 'project' : 'projects'}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {comparison.projectNames.map((name, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                          {name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm text-gray-600">Load →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          {comparisonHistory.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No comparison history yet</p>
              <p className="text-sm text-gray-400 mt-1">Your unlocked comparisons will appear here</p>
            </div>
          )}
        </div>
      )}

      {/* Currently Comparing */}
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
        <p className="text-sm font-medium text-gray-900 mb-2">Currently Comparing:</p>
        <div className="flex flex-wrap gap-2">
          <div className="px-3 py-1 bg-black text-white rounded-full text-sm font-medium">
            Your Project
          </div>
          {selectedBenchmarks.map((project) => (
            <div key={project.id} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm font-medium flex items-center">
              {project.name}
              <button onClick={() => toggleProject(project.id)} className="ml-2 hover:text-red-600">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-green-600" />
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
              {yourProject.activeUsers > selectedBenchmarks.reduce((sum, p) => sum + p.activeUsers, 0) / selectedBenchmarks.length ? '↑ Above Avg' : '↓ Below Avg'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Your Active Users</p>
          <p className="text-2xl font-bold text-gray-900">{yourProject.activeUsers.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Peer Avg: {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.activeUsers, 0) / selectedBenchmarks.length).toLocaleString()}</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 text-yellow-600" />
            <span className={`text-xs font-medium px-2 py-1 rounded ${yourProject.retention > selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length
              ? 'text-green-600 bg-green-50'
              : 'text-red-600 bg-red-50'
              }`}>
              {yourProject.retention > selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length ? '↑ Above Avg' : '↓ Below Avg'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Your Retention</p>
          <p className="text-2xl font-bold text-gray-900">{yourProject.retention}%</p>
          <p className="text-xs text-gray-500 mt-1">Peer Avg: {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length)}%</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <TrendingDown className="w-8 h-8 text-red-600" />
            <span className={`text-xs font-medium px-2 py-1 rounded ${yourProject.churn < selectedBenchmarks.reduce((sum, p) => sum + p.churn, 0) / selectedBenchmarks.length
              ? 'text-green-600 bg-green-50'
              : 'text-red-600 bg-red-50'
              }`}>
              {yourProject.churn < selectedBenchmarks.reduce((sum, p) => sum + p.churn, 0) / selectedBenchmarks.length ? '↓ Better' : '↑ Worse'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Your Churn Rate</p>
          <p className="text-2xl font-bold text-gray-900">{yourProject.churn}%</p>
          <p className="text-xs text-gray-500 mt-1">Peer Avg: {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.churn, 0) / selectedBenchmarks.length)}%</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 text-indigo-600" />
            <span className={`text-xs font-medium px-2 py-1 rounded ${yourProject.growthRate > selectedBenchmarks.reduce((sum, p) => sum + p.growthRate, 0) / selectedBenchmarks.length
              ? 'text-green-600 bg-green-50'
              : 'text-red-600 bg-red-50'
              }`}>
              {yourProject.growthRate > selectedBenchmarks.reduce((sum, p) => sum + p.growthRate, 0) / selectedBenchmarks.length ? '↑ Above Avg' : '↓ Below Avg'}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-1">Your Growth Rate</p>
          <p className="text-2xl font-bold text-gray-900">{yourProject.growthRate}%</p>
          <p className="text-xs text-gray-500 mt-1">Peer Avg: {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.growthRate, 0) / selectedBenchmarks.length)}%</p>
        </div>
      </div>

      {/* Performance Radar */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Performance Comparison</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar name="Your Project" dataKey="Your Project" stroke="#000000" fill="#000000" fillOpacity={0.3} />
              {selectedBenchmarks.map((project, i) => (
                <Radar
                  key={project.id}
                  name={project.name}
                  dataKey={project.name}
                  stroke={['#3b82f6', '#10b981', '#f59e0b'][i]}
                  fill={['#3b82f6', '#10b981', '#f59e0b'][i]}
                  fillOpacity={0.2}
                />
              ))}
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed Comparison Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-bold text-gray-900">Detailed Metrics Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
              <tr>
                <th className="px-6 py-4">Metric</th>
                <th className="px-6 py-4 bg-black text-white">Your Project</th>
                {selectedBenchmarks.map((project) => (
                  <th key={project.id} className="px-6 py-4">{project.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Active Users</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">{yourProject.activeUsers.toLocaleString()}</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">{project.activeUsers.toLocaleString()}</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Retention Rate</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">{yourProject.retention}%</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">{project.retention}%</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Churn Rate</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">{yourProject.churn}%</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">{project.churn}%</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Adoption Rate</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">{yourProject.adoption}%</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">{project.adoption}%</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Avg Fee Per Wallet</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">${yourProject.avgFee}</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">${project.avgFee}</td>
                ))}
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Growth Rate</td>
                <td className="px-6 py-4 bg-gray-50 font-bold">{yourProject.growthRate}%</td>
                {selectedBenchmarks.map((project) => (
                  <td key={project.id} className="px-6 py-4">{project.growthRate}%</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-green-50 border border-green-100 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-sm">✓</span>
            </div>
            Your Strengths
          </h3>
          <ul className="space-y-3">
            {yourProject.retention > selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Strong Retention:</span> Your {yourProject.retention}% retention is above the peer average of {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length)}%
              </li>
            )}
            {yourProject.churn < selectedBenchmarks.reduce((sum, p) => sum + p.churn, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Lower Churn:</span> Your {yourProject.churn}% churn rate beats the peer average of {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.churn, 0) / selectedBenchmarks.length)}%
              </li>
            )}
            {yourProject.growthRate > selectedBenchmarks.reduce((sum, p) => sum + p.growthRate, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Faster Growth:</span> Your {yourProject.growthRate}% growth outpaces the peer average of {Math.round(selectedBenchmarks.reduce((sum, p) => sum + p.growthRate, 0) / selectedBenchmarks.length)}%
              </li>
            )}
          </ul>
        </div>

        <div className="bg-yellow-50 border border-yellow-100 p-6 rounded-xl">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-sm">!</span>
            </div>
            Growth Opportunities
          </h3>
          <ul className="space-y-3">
            {yourProject.retention < selectedBenchmarks.reduce((sum, p) => sum + p.retention, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Improve Retention:</span> Focus on engagement strategies used by top performers like {selectedBenchmarks.sort((a, b) => b.retention - a.retention)[0].name}
              </li>
            )}
            {yourProject.adoption < selectedBenchmarks.reduce((sum, p) => sum + p.adoption, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Boost Adoption:</span> Your {yourProject.adoption}% adoption could benefit from best practices of {selectedBenchmarks.sort((a, b) => b.adoption - a.adoption)[0].name}
              </li>
            )}
            {yourProject.activeUsers < selectedBenchmarks.reduce((sum, p) => sum + p.activeUsers, 0) / selectedBenchmarks.length && (
              <li className="text-sm text-gray-700">
                <span className="font-medium">Scale User Base:</span> Study acquisition channels of higher-performing peers
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Comparison;
