import TopNav from '../components/layout/TopNav';
import MetricCard from '../components/MetricCard';
import { ShieldCheck, AlertTriangle, UserPlus, Diamond } from 'lucide-react';
import { Doughnut, Bar, Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement);

export default function CustomerAnalytics() {
  const genderData = {
    labels: ['Female', 'Male'],
    datasets: [{ data: [51, 49], backgroundColor: ['#8B5CF6', '#2563EB'], borderWidth: 0, cutout: '65%' }]
  };

  const seniorData = {
    labels: ['Yes', 'No'],
    datasets: [{ data: [16, 84], backgroundColor: ['#2563EB', '#EFF6FF'], borderWidth: 0, cutout: '65%' }]
  };

  const tenureData = {
    labels: ['0', '12', '24', '36', '48', '60', '72+'],
    datasets: [{
      label: 'Customers',
      data: [150, 220, 180, 280, 320, 500, 480, 200],
      backgroundColor: '#BFDBFE',
      borderRadius: 4,
    }]
  };

  const ltvData = {
    datasets: [
      { label: 'Standard', data: [{ x: 20, y: 500 }], backgroundColor: '#2563EB', pointRadius: 8 },
      { label: 'Stable', data: [{ x: 50, y: 3000 }], backgroundColor: '#93C5FD', pointRadius: 24 },
      { label: 'Churn', data: [{ x: 30, y: 1000 }], backgroundColor: '#FCA5A5', pointRadius: 18 },
      { label: 'VIP', data: [{ x: 100, y: 6000 }], backgroundColor: '#D6BCFA', pointRadius: 30 },
    ]
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50">
      <TopNav title="Customer Analytics" />
      <div className="flex-1 overflow-y-auto p-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Customer Analytics</h1>
            <p className="text-gray-500 mt-1">Deep dive into demographic segments and historical behavior patterns.</p>
          </div>
          <button className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
            <SparklesIcon /> Generate Report
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-8 flex flex-wrap items-center gap-4 shadow-sm">
          <span className="font-bold text-gray-700 flex items-center gap-2 ml-2"><FilterIcon /> FILTERS:</span>
          {['Gender', 'Contract', 'Payment', 'Internet', 'Region'].map(filter => (
            <select key={filter} className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-4 py-2 outline-none">
              <option>{filter}: All</option>
            </select>
          ))}
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard title="Loyal Customers" value="3,248" icon={<ShieldCheck size={20}/>} trend="+12% vs LY" trendUp={true} subtitle="45.8%" />
          <MetricCard title="At Risk Customers" value="1,104" icon={<AlertTriangle size={20}/>} trend="+5% High" trendUp={false} alert={true} subtitle="15.5%" />
          <MetricCard title="New Customers" value="842" icon={<UserPlus size={20}/>} trend="New Segment" trendUp={true} subtitle="11.9%" />
          <MetricCard title="High Value Customers" value="1,894" icon={<Diamond size={20}/>} trend="$1.2M ARPU" trendUp={true} subtitle="26.8%" />
        </div>

        {/* Demographics Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center relative">
            <h3 className="font-bold text-gray-900 text-left mb-4">Gender Distribution</h3>
            <div className="h-32 relative flex justify-center">
              <Doughnut data={genderData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-900">51%</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Female</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Female</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Male</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center relative">
            <h3 className="font-bold text-gray-900 text-left mb-4">Senior Citizens</h3>
            <div className="h-32 relative flex justify-center">
              <Doughnut data={seniorData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-gray-900">16%</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Seniors</span>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4 text-xs">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Yes</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-50"></span> No</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-6">Partner Status</h3>
             <div className="space-y-6">
               <div>
                 <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">Has Partner</span><span className="font-bold">48%</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-600 h-2 rounded-full w-[48%]"></div></div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">Single</span><span className="font-bold">52%</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-purple-500 h-2 rounded-full w-[52%]"></div></div>
               </div>
             </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
             <h3 className="font-bold text-gray-900 mb-6">Dependents</h3>
             <div className="space-y-6">
               <div>
                 <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">Has Dependents</span><span className="font-bold">30%</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-orange-500 h-2 rounded-full w-[30%]"></div></div>
               </div>
               <div>
                 <div className="flex justify-between text-sm mb-2"><span className="text-gray-600">None</span><span className="font-bold">70%</span></div>
                 <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-100 h-2 rounded-full w-[70%]"></div></div>
               </div>
             </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-gray-900">Tenure Distribution</h3>
                <p className="text-sm text-gray-500">Customer retention lifespan in months</p>
              </div>
              <div className="bg-gray-100 p-1 rounded-lg flex text-xs font-medium">
                <button className="px-3 py-1 rounded-md text-gray-500">Daily</button>
                <button className="px-3 py-1 rounded-md bg-blue-600 text-white shadow-sm">Monthly</button>
              </div>
            </div>
            <div className="h-64"><Bar data={tenureData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { display: false } } }} /></div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-gray-900">Revenue vs Lifetime Value</h3>
                <p className="text-sm text-gray-500">Correlation between monthly charges and LTV</p>
              </div>
            </div>
            <div className="h-64"><Scatter data={ltvData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { grid: { display: false } } } }} /></div>
            <div className="flex justify-center gap-6 mt-4 text-xs border-t border-gray-100 pt-4">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Standard Segment</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-orange-700"></span> High LTV</span>
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-600"></span> High Churn Risk</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function SparklesIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
}

function FilterIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
}
