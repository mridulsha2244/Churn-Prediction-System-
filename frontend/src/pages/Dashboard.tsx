import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { Users, TrendingDown, DollarSign, Activity } from 'lucide-react';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend
);

export default function Dashboard() {
  const [kpis] = useState({
    totalCustomers: 7043,
    churnRate: '26.54%',
    revenueAtRisk: '$153,400',
    retentionRate: '73.46%'
  });

  const doughnutData = {
    labels: ['High Risk', 'Medium Risk', 'Low Risk'],
    datasets: [{
      data: [15, 30, 55],
      backgroundColor: ['#EF4444', '#F59E0B', '#10B981'],
    }]
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Churn Rate',
      data: [25, 26, 24, 28, 27, 26.5],
      borderColor: '#2563EB',
      tension: 0.1
    }]
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Executive Dashboard</h1>
        <p className="text-gray-500 mt-1">Real-time overview of customer churn and revenue risks.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-brand-blue rounded-lg"><Users size={24}/></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Customers</p>
            <p className="text-2xl font-bold text-gray-900">{kpis.totalCustomers}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-red-50 text-brand-risk rounded-lg"><TrendingDown size={24}/></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Churn Rate</p>
            <p className="text-2xl font-bold text-gray-900">{kpis.churnRate}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-500 rounded-lg"><DollarSign size={24}/></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Revenue at Risk</p>
            <p className="text-2xl font-bold text-gray-900">{kpis.revenueAtRisk}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-50 text-brand-accent rounded-lg"><Activity size={24}/></div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Retention Rate</p>
            <p className="text-2xl font-bold text-gray-900">{kpis.retentionRate}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Historical Churn Trend</h2>
          <div className="h-64 flex items-center justify-center">
            <Line data={lineData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Risk Segmentation</h2>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
}
