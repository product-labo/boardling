import React, { useState } from 'react';
import { Users, Wallet, TrendingUp, TrendingDown, Activity, DollarSign, AlertTriangle, Bell } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import MetricDetailModal from '../components/dashboard/MetricDetailModal';

// Mock data
const userGrowthData = [
  { name: 'Mon', users: 4200 },
  { name: 'Tue', users: 4500 },
  { name: 'Wed', users: 4800 },
  { name: 'Thu', users: 5100 },
  { name: 'Fri', users: 4900 },
  { name: 'Sat', users: 5300 },
  { name: 'Sun', users: 5600 },
];

const retentionData = [
  { week: 'W1', rate: 100 },
  { week: 'W2', rate: 65 },
  { week: 'W3', rate: 52 },
  { week: 'W4', rate: 45 },
  { week: 'W5', rate: 41 },
  { week: 'W6', rate: 38 },
];

const funnelData = [
  { stage: 'Wallet Created', wallets: 10000, rate: 100, dropOff: 0 },
  { stage: 'First Transaction', wallets: 7500, rate: 75, dropOff: 25 },
  { stage: 'Second Transaction', wallets: 5250, rate: 70, dropOff: 30 },
  { stage: 'Active User (5+ Tx)', wallets: 3150, rate: 60, dropOff: 40 },
  { stage: 'High-Value User', wallets: 1575, rate: 50, dropOff: 50 },
];

const Dashboard: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const metrics = [
    {
      id: 'transactions',
      icon: <Activity className="w-6 h-6 text-blue-600" />,
      iconBg: 'bg-blue-100',
      value: '245,892',
      label: 'Total Transactions',
      change: '+12%',
      changeType: 'positive',
    },
    {
      id: 'active-users',
      icon: <Users className="w-6 h-6 text-green-600" />,
      iconBg: 'bg-green-100',
      value: '5,643',
      label: 'Active Users (MAU)',
      change: '+8%',
      changeType: 'positive',
      subtitle: 'DAU: 1,234 • WAU: 3,456',
    },
    {
      id: 'new-users',
      icon: <Wallet className="w-6 h-6 text-purple-600" />,
      iconBg: 'bg-purple-100',
      value: '892',
      label: 'New Users This Week',
      change: '+15%',
      changeType: 'positive',
    },
    {
      id: 'retention',
      icon: <TrendingUp className="w-6 h-6 text-yellow-600" />,
      iconBg: 'bg-yellow-100',
      value: '38%',
      label: 'Retention Rate (W4)',
      change: '+2.4%',
      changeType: 'positive',
    },
    {
      id: 'churn',
      icon: <TrendingDown className="w-6 h-6 text-red-600" />,
      iconBg: 'bg-red-100',
      value: '12%',
      label: 'Churn Rate',
      change: '-0.8%',
      changeType: 'positive',
    },
    {
      id: 'adoption',
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      iconBg: 'bg-indigo-100',
      value: '52%',
      label: 'Adoption Rate',
      change: '+5.2%',
      changeType: 'positive',
    },
    {
      id: 'revenue',
      icon: <DollarSign className="w-6 h-6 text-emerald-600" />,
      iconBg: 'bg-emerald-100',
      value: '$124.5K',
      label: 'Total Fees Collected',
      change: '+18%',
      changeType: 'positive',
    },
    {
      id: 'avg-fee',
      icon: <Wallet className="w-6 h-6 text-teal-600" />,
      iconBg: 'bg-teal-100',
      value: '$22.05',
      label: 'Avg Fee Per Wallet',
      change: '-2.1%',
      changeType: 'negative',
    },
  ];

  const renderMetricDetail = (metricId: string) => {
    const detailData: Record<string, any> = {
      transactions: {
        title: 'Total Transactions',
        value: '245,892',
        change: '+12%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Today</p>
                <p className="text-2xl font-bold text-gray-900">8,234</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">54,123</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">245,892</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">30-Day Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[...Array(30)].map((_, i) => ({ day: i + 1, txs: Math.floor(Math.random() * 10000) + 5000 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="txs" stroke="#3b82f6" fill="#93c5fd" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Transaction Types</h3>
              <div className="space-y-3">
                {[
                  { type: 'Transfers', count: '125,432', percent: 51 },
                  { type: 'Swaps', count: '84,234', percent: 34 },
                  { type: 'Stakes', count: '36,226', percent: 15 },
                ].map((item) => (
                  <div key={item.type} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.type}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 h-2 bg-gray-100 rounded-full">
                        <div className="h-2 bg-blue-500 rounded-full" style={{ width: `${item.percent}%` }} />
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-20 text-right">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      'active-users': {
        title: 'Active Users',
        value: '5,643',
        change: '+8%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">DAU</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
                <p className="text-xs text-green-600 mt-1">+5.2%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">WAU</p>
                <p className="text-2xl font-bold text-gray-900">3,456</p>
                <p className="text-xs text-green-600 mt-1">+7.1%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">MAU</p>
                <p className="text-2xl font-bold text-gray-900">5,643</p>
                <p className="text-xs text-green-600 mt-1">+8.0%</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Daily Active Users (30 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[...Array(30)].map((_, i) => ({ day: i + 1, users: Math.floor(Math.random() * 500) + 1000 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">User Activity Distribution</h3>
              <div className="space-y-2">
                {[
                  { label: 'Highly Active (10+ txs/week)', count: 892, color: 'bg-green-500' },
                  { label: 'Active (5-9 txs/week)', count: 1432, color: 'bg-blue-500' },
                  { label: 'Moderate (2-4 txs/week)', count: 2134, color: 'bg-yellow-500' },
                  { label: 'Light (1 tx/week)', count: 1185, color: 'bg-gray-500' },
                ].map((segment) => (
                  <div key={segment.label} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${segment.color} rounded-full`} />
                    <span className="text-sm text-gray-700 flex-1">{segment.label}</span>
                    <span className="text-sm font-bold text-gray-900">{segment.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      'new-users': {
        title: 'New Users This Week',
        value: '892',
        change: '+15%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Yesterday</p>
                <p className="text-2xl font-bold text-gray-900">142</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Average/Day</p>
                <p className="text-2xl font-bold text-gray-900">127</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">New User Growth (7 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[...Array(7)].map((_, i) => ({ day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i], users: Math.floor(Math.random() * 50) + 100 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="users" fill="#a855f7" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Acquisition Channels</h3>
              <div className="space-y-3">
                {[
                  { channel: 'Organic', count: 425, percent: 48 },
                  { channel: 'Referral', count: 312, percent: 35 },
                  { channel: 'Social', count: 155, percent: 17 },
                ].map((item) => (
                  <div key={item.channel} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.channel}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 h-2 bg-gray-100 rounded-full">
                        <div className="h-2 bg-purple-500 rounded-full" style={{ width: `${item.percent}%` }} />
                      </div>
                      <span className="text-sm font-bold text-gray-900">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      retention: {
        title: 'Retention Rate',
        value: '38%',
        change: '+2.4%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              {[
                { week: 'Week 1', rate: '100%' },
                { week: 'Week 2', rate: '65%' },
                { week: 'Week 4', rate: '45%' },
                { week: 'Week 6', rate: '38%' },
              ].map((item) => (
                <div key={item.week} className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">{item.week}</p>
                  <p className="text-2xl font-bold text-gray-900">{item.rate}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Retention Curve</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={retentionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="week" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#eab308" strokeWidth={3} dot={{ fill: '#eab308', r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Retention by Cohort</h3>
              <div className="space-y-2">
                {[
                  { cohort: 'Oct 2024', w1: 100, w4: 52, w12: 34 },
                  { cohort: 'Nov 2024', w1: 100, w4: 48, w12: 31 },
                  { cohort: 'Dec 2024', w1: 100, w4: 45, w12: null },
                ].map((item) => (
                  <div key={item.cohort} className="grid grid-cols-4 gap-2 text-sm">
                    <span className="font-medium text-gray-700">{item.cohort}</span>
                    <span className="text-gray-900">W1: {item.w1}%</span>
                    <span className="text-gray-900">W4: {item.w4}%</span>
                    <span className="text-gray-900">W12: {item.w12 ? `${item.w12}%` : 'TBD'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      churn: {
        title: 'Churn Rate',
        value: '12%',
        change: '-0.8%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">12%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Last Week</p>
                <p className="text-2xl font-bold text-gray-900">12.8%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Industry Avg</p>
                <p className="text-2xl font-bold text-gray-900">18%</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Churn Trend (30 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[...Array(30)].map((_, i) => ({ day: i + 1, churn: Math.random() * 5 + 10 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="churn" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Churn Reasons</h3>
              <div className="space-y-3">
                {[
                  { reason: 'Inactivity (30+ days)', count: 234, percent: 42 },
                  { reason: 'Low engagement', count: 167, percent: 30 },
                  { reason: 'Wallet transfer', count: 89, percent: 16 },
                  { reason: 'Other', count: 67, percent: 12 },
                ].map((item) => (
                  <div key={item.reason} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.reason}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 h-2 bg-gray-100 rounded-full">
                        <div className="h-2 bg-red-500 rounded-full" style={{ width: `${item.percent}%` }} />
                      </div>
                      <span className="text-sm font-bold text-gray-900">{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      adoption: {
        title: 'Adoption Rate',
        value: '52%',
        change: '+5.2%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Current Rate</p>
                <p className="text-2xl font-bold text-gray-900">52%</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Target Rate</p>
                <p className="text-2xl font-bold text-gray-900">65%</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Adoption Funnel</h3>
              <div className="space-y-2">
                {funnelData.map((stage, i) => (
                  <div key={i} className="relative">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                      <span className="text-sm font-bold text-gray-900">{stage.wallets.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-3 rounded-full ${stage.dropOff >= 40 ? 'bg-red-500' : stage.dropOff >= 25 ? 'bg-yellow-500' : 'bg-green-500'}`}
                          style={{ width: `${stage.rate}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600 w-12">{stage.rate}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Progress</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[...Array(6)].map((_, i) => ({ month: `M${i + 1}`, rate: Math.floor(Math.random() * 20) + 40 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        ),
      },
      revenue: {
        title: 'Total Fees Collected',
        value: '$124.5K',
        change: '+18%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Today</p>
                <p className="text-2xl font-bold text-gray-900">$4.2K</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">This Week</p>
                <p className="text-2xl font-bold text-gray-900">$28.5K</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">This Month</p>
                <p className="text-2xl font-bold text-gray-900">$124.5K</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue Trend (30 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={[...Array(30)].map((_, i) => ({ day: i + 1, revenue: Math.floor(Math.random() * 2000) + 3000 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="#86efac" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue by Type</h3>
              <div className="space-y-3">
                {[
                  { type: 'Transaction Fees', amount: '$64.2K', percent: 52 },
                  { type: 'Swap Fees', amount: '$42.3K', percent: 34 },
                  { type: 'Staking Rewards', amount: '$18.0K', percent: 14 },
                ].map((item) => (
                  <div key={item.type} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{item.type}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-32 h-2 bg-gray-100 rounded-full">
                        <div className="h-2 bg-emerald-500 rounded-full" style={{ width: `${item.percent}%` }} />
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-16 text-right">{item.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
      'avg-fee': {
        title: 'Avg Fee Per Wallet',
        value: '$22.05',
        change: '-2.1%',
        content: (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Current</p>
                <p className="text-2xl font-bold text-gray-900">$22.05</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">Last Week</p>
                <p className="text-2xl font-bold text-gray-900">$22.52</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">All-Time High</p>
                <p className="text-2xl font-bold text-gray-900">$28.43</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Avg Fee Trend (30 Days)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={[...Array(30)].map((_, i) => ({ day: i + 1, fee: Math.random() * 10 + 18 }))}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="fee" stroke="#14b8a6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Fee Distribution</h3>
              <div className="space-y-2">
                {[
                  { range: '$0-$10', wallets: 2341, color: 'bg-red-500' },
                  { range: '$10-$20', wallets: 1876, color: 'bg-yellow-500' },
                  { range: '$20-$50', wallets: 982, color: 'bg-green-500' },
                  { range: '$50+', wallets: 444, color: 'bg-blue-500' },
                ].map((segment) => (
                  <div key={segment.range} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${segment.color} rounded-full`} />
                    <span className="text-sm text-gray-700 w-20">{segment.range}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full">
                      <div className={`h-2 ${segment.color} rounded-full`} style={{ width: `${(segment.wallets / 5643) * 100}%` }} />
                    </div>
                    <span className="text-sm font-bold text-gray-900">{segment.wallets.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ),
      },
    };

    return detailData[metricId] || { title: '', value: '', change: '', content: null };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Real-time analytics across your Zcash project</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            Export Data
          </button>
          <button className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800">
            Create Report
          </button>
        </div>
      </div>

      {/* Large Tiles - Key Metrics (Clickable) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <button
            key={metric.id}
            onClick={() => setSelectedMetric(metric.id)}
            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-300 transition-all text-left cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${metric.iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {metric.icon}
              </div>
              <span
                className={`text-sm font-medium px-2 py-1 rounded ${metric.changeType === 'positive' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                  }`}
              >
                {metric.change}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
            <p className="text-sm text-gray-500 mt-1">{metric.label}</p>
            {metric.subtitle && (
              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-600">
                <span>{metric.subtitle}</span>
              </div>
            )}
            <p className="text-xs text-gray-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              Click for details →
            </p>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedMetric && (
        <MetricDetailModal
          isOpen={!!selectedMetric}
          onClose={() => setSelectedMetric(null)}
          title={renderMetricDetail(selectedMetric).title}
          currentValue={renderMetricDetail(selectedMetric).value}
          change={renderMetricDetail(selectedMetric).change}
        >
          {renderMetricDetail(selectedMetric).content}
        </MetricDetailModal>
      )}

      {/* User Growth Trend Chart */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-900">User Growth Trend</h3>
          <select className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-black">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                cursor={{ fill: '#f9fafb' }}
              />
              <Bar dataKey="users" fill="#000000" radius={[8, 8, 0, 0]} barSize={50} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Middle Section: Retention, Funnel, Productivity, Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Retention Overview */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Retention Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-gray-900">100%</p>
              <p className="text-xs text-gray-500">Week 1</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">45%</p>
              <p className="text-xs text-gray-500">Week 4</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">38%</p>
              <p className="text-xs text-gray-500">Week 6</p>
            </div>
          </div>
        </div>

        {/* Adoption Funnel Summary */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Adoption Funnel Summary</h3>
          <div className="space-y-3">
            {funnelData.map((stage, i) => (
              <div key={i} className="relative">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                  <span className="text-sm font-bold text-gray-900">{stage.wallets.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-3 rounded-full ${stage.dropOff >= 40 ? 'bg-red-500' : stage.dropOff >= 25 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                      style={{ width: `${stage.rate}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-600 w-12 text-right">{stage.rate}%</span>
                  {stage.dropOff > 0 && (
                    <span className="text-xs font-medium text-red-600 w-16 text-right">-{stage.dropOff}%</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Productivity Score Panel */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Productivity Score</h3>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle
                  className="text-gray-200 stroke-current"
                  strokeWidth="8"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                />
                <circle
                  className="text-green-500 stroke-current"
                  strokeWidth="8"
                  strokeLinecap="round"
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset="62.8"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">75</span>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Tx Score', value: 82, color: 'green' },
              { label: 'Days Active', value: 68, color: 'yellow' },
              { label: 'Recurring Patterns', value: 75, color: 'green' },
            ].map((metric, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{metric.label}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 h-2 bg-gray-100 rounded-full">
                    <div
                      className={`h-2 rounded-full ${metric.color === 'green' ? 'bg-green-500' : 'bg-yellow-500'}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-8">{metric.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Alerts / Recommendations */}
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Alerts & Insights</h3>
            <Bell className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {[
              {
                type: 'warning',
                title: '85 Wallets at Risk',
                description: 'Low transaction frequency in past 7 days',
                action: 'View Details',
              },
              {
                type: 'danger',
                title: '23 High-Value Users Inactive',
                description: 'No transactions in 14 days',
                action: 'Send Re-engagement',
              },
              {
                type: 'success',
                title: '156 Users Highly Engaged',
                description: 'Completed 10+ transactions this week',
                action: 'View Segment',
              },
              {
                type: 'info',
                title: 'Adoption Up 15%',
                description: 'New wallet onboarding trending up',
                action: 'View Report',
              },
            ].map((alert, i) => (
              <div
                key={i}
                className={`p-4 rounded-lg border ${alert.type === 'danger'
                    ? 'bg-red-50 border-red-100'
                    : alert.type === 'warning'
                      ? 'bg-yellow-50 border-yellow-100'
                      : alert.type === 'success'
                        ? 'bg-green-50 border-green-100'
                        : 'bg-blue-50 border-blue-100'
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900">{alert.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{alert.description}</p>
                  </div>
                  <AlertTriangle
                    className={`w-5 h-5 ${alert.type === 'danger'
                        ? 'text-red-600'
                        : alert.type === 'warning'
                          ? 'text-yellow-600'
                          : alert.type === 'success'
                            ? 'text-green-600'
                            : 'text-blue-600'
                      }`}
                  />
                </div>
                <button
                  className={`mt-2 text-xs font-medium ${alert.type === 'danger'
                      ? 'text-red-700'
                      : alert.type === 'warning'
                        ? 'text-yellow-700'
                        : alert.type === 'success'
                          ? 'text-green-700'
                          : 'text-blue-700'
                    } hover:underline`}
                >
                  {alert.action} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
