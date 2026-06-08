import TopNav from '../components/layout/TopNav';
import MetricCard from '../components/MetricCard';
import { Users, UserCheck, UserMinus, Percent, DollarSign, Sparkles } from 'lucide-react';
import { Line, Doughnut, Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, Filler);

export default function RetentionDashboard() {
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    elements: {
      line: { tension: 0.4 } // Smooth curves
    },
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: { grid: { display: false } },
      y: { display: false }
    }
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [{
      label: 'Predictions',
      data: [12, 19, 10, 25, 12, 30, 22],
      borderColor: '#2563EB',
      backgroundColor: 'rgba(37, 99, 235, 0.1)',
      borderWidth: 3,
      fill: true,
    }]
  };

  const doughnutData = {
    labels: ['Contract End', 'Price Sensitivity', 'Poor Support'],
    datasets: [{
      data: [45, 28, 15],
      backgroundColor: ['#2563EB', '#8B5CF6', '#EF4444'],
      borderWidth: 0,
      cutout: '70%',
    }]
  };

  const scatterData = {
    datasets: [
      { label: 'High Value', data: [{ x: 1, y: 10 }, { x: 2, y: 20 }, { x: 3, y: 15 }, { x: 4, y: 30 }], backgroundColor: '#2563EB' },
      { label: 'Stable', data: [{ x: 1.5, y: 5 }, { x: 2.5, y: 8 }, { x: 3.5, y: 10 }], backgroundColor: '#D1D5DB' },
    ]
  };

  const scatterOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { callback: (val: number | string) => ['Enterprise', 'Mid-Market', 'Small Bus.', 'Startup'][Number(val)-1] || '' } },
      y: { display: false }
    }
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50">
      <TopNav title="Retention Dashboard" />
      <div className="flex-1 overflow-y-auto p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Retention Dashboard</h1>
            <p className="text-gray-500 mt-1">AI-driven insights for customer lifecycle management.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 flex items-center gap-2 transition-colors">
              Export
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors shadow-sm">
              <Sparkles size={18} /> AI Analysis
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <MetricCard title="Total Customers" value="124,802" icon={<Users size={20}/>} trend="+12%" trendUp={true} />
          <MetricCard title="Active Customers" value="98,450" icon={<UserCheck size={20}/>} trend="+8%" trendUp={true} />
          <MetricCard title="Churned Customers" value="2,340" icon={<UserMinus size={20}/>} trend="-5%" trendUp={false} />
          <MetricCard title="Churn Rate" value="2.4%" icon={<Percent size={20}/>} trend="-0.3%" trendUp={true} />
          <MetricCard title="Revenue at Risk" value="$1.2M" icon={<DollarSign size={20}/>} alert={true} subtitle="High Alert" />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Monthly Churn Trend</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600"></span> Predictions</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-200"></span> Historical</span>
              </div>
            </div>
            <div className="h-64"><Line data={lineData} options={lineOptions} /></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-4">Churn Distribution</h3>
            <div className="h-48 relative">
              <Doughnut data={doughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">2.4%</span>
                <span className="text-xs text-gray-500">Overall</span>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Contract End</span><span className="font-medium">45%</span></div>
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Price Sensitivity</span><span className="font-medium">28%</span></div>
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> Poor Support</span><span className="font-medium">15%</span></div>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Customer Growth</h3>
              <span className="text-emerald-600 bg-emerald-50 text-xs px-2 py-1 rounded-full font-medium">+18.4% YoY</span>
            </div>
            <div className="h-48"><Line data={lineData} options={lineOptions} /></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative">
             <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Revenue Impact by Segment</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600"></span> High Value</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-200"></span> Stable</span>
              </div>
            </div>
            <div className="h-48"><Scatter data={scatterData} options={scatterOptions} /></div>
            <button className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 bg-blue-600 rounded-full text-white shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform hover:scale-105">
              +
            </button>
          </div>
        </div>

        {/* Insight Banner */}
        <div className="bg-white rounded-xl border-2 border-blue-100 shadow-md shadow-blue-50 p-6 flex items-center justify-between mb-8">
           <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                  <Sparkles size={24} />
                </div>
                <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Predictive Insight: Unusual Churn Spike Detected</h3>
                <p className="text-gray-600 text-sm mt-1 max-w-3xl">
                  AI has identified a <strong>14% increase</strong> in "Price Sensitivity" churn signals among Enterprise users in the <strong>EMEA</strong> region. We recommend launching the <strong>Loyalty Retention Campaign</strong> for 1,240 at-risk accounts.
                </p>
              </div>
           </div>
           <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors shrink-0">
             Apply Recommendation →
           </button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">High Risk Customers</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All At-Risk Customers</button>
          </div>
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs uppercase text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Churn Probability</th>
                <th className="px-6 py-4 font-medium">Revenue Value</th>
                <th className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">SC</div>
                    <div>
                      <p className="font-medium text-gray-900 text-base">Stellar Corp</p>
                      <p className="text-xs">Enterprise Account</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-600">High Risk</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 w-[92%]"></div>
                    </div>
                    <span className="font-medium text-gray-900">92%</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">$142,500 <span className="text-gray-400 font-normal">/yr</span></td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition-colors">Reach Out</button>
                </td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">GN</div>
                    <div>
                      <p className="font-medium text-gray-900 text-base">Global Nexus</p>
                      <p className="text-xs">Mid-Market</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-red-100 text-red-600">High Risk</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600 w-[85%]"></div>
                    </div>
                    <span className="font-medium text-gray-900">85%</span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">$68,200 <span className="text-gray-400 font-normal">/yr</span></td>
                <td className="px-6 py-4">
                  <button className="px-4 py-2 border border-gray-200 rounded-lg text-blue-600 font-medium hover:bg-blue-50 transition-colors">Reach Out</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
