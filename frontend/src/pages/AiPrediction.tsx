import TopNav from '../components/layout/TopNav';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Sparkles } from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement);

export default function AiPrediction() {
  const riskData = {
    labels: ['High', 'Med', 'Low'],
    datasets: [{ data: [12, 28, 60], backgroundColor: ['#EF4444', '#F59E0B', '#10B981'], borderWidth: 0, cutout: '80%' }]
  };

  const probData = {
    labels: ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'],
    datasets: [{
      label: 'Predictions',
      data: [5, 8, 12, 18, 30, 45, 40, 25, 15, 8, 3],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      backgroundColor: (context: any) => {
        const index = context.dataIndex;
        if (index === 5 || index === 6) return '#2563EB';
        return '#DBEAFE';
      },
      borderRadius: 4,
    }]
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50">
      <TopNav title="AI Churn Prediction" />
      <div className="flex-1 overflow-y-auto p-8 relative">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Churn Prediction</h1>
            <p className="text-gray-500 mt-1">Machine learning insights into customer retention risk</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors shadow-sm">
              <Sparkles size={18} /> Analyze Risk
            </button>
            <button className="px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 flex items-center gap-2 transition-colors">
              <DownloadIcon /> Export Report
            </button>
          </div>
        </div>

        {/* Top Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center relative">
            <h3 className="font-bold text-gray-900 text-left mb-4">Risk Segmentation</h3>
            <div className="h-48 relative flex justify-center">
              <Doughnut data={riskData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">1,284</span>
                <span className="text-xs text-gray-500 mt-1">Total Users</span>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-6 border-t border-gray-100 pt-4">
              <span className="text-sm font-medium"><span className="inline-block w-3 h-1 bg-red-500 mr-2"></span>High (12%)</span>
              <span className="text-sm font-medium"><span className="inline-block w-3 h-1 bg-amber-500 mr-2"></span>Med (28%)</span>
              <span className="text-sm font-medium"><span className="inline-block w-3 h-1 bg-emerald-500 mr-2"></span>Low (60%)</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-2 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Churn Probability Distribution</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span> Predictions
              </div>
            </div>
            <div className="flex-1 min-h-[200px]">
              <Bar data={probData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { display: false } } }} />
            </div>
          </div>
        </div>

        {/* Explainability Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Global Feature Importance</h3>
            <div className="space-y-5">
              <FeatureBar label="Contract Tenure" value="88%" color="bg-blue-600" />
              <FeatureBar label="Monthly Charges" value="74%" color="bg-blue-600" />
              <FeatureBar label="Support Tickets" value="61%" color="bg-purple-500" />
              <FeatureBar label="Data Usage Trend" value="42%" color="bg-purple-500" />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold text-gray-900">Model SHAP Explainability</h3>
              <div className="flex gap-4 text-xs font-medium">
                <span className="text-red-500">Pos Influence</span>
                <span className="text-blue-600">Neg Influence</span>
              </div>
            </div>
            <div className="space-y-6">
               <div>
                 <p className="text-sm text-gray-600 mb-2">Payment Delay</p>
                 <div className="relative h-3 bg-gray-100 rounded-full flex items-center">
                   <div className="absolute left-[30%] w-2 h-2 rounded-full bg-blue-400"></div>
                   <div className="absolute left-[50%] w-2 h-2 rounded-full bg-blue-600"></div>
                   <div className="absolute left-[70%] w-2 h-2 rounded-full bg-red-400"></div>
                   <div className="absolute left-[80%] w-3 h-3 rounded-full bg-red-600"></div>
                   <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300"></div>
                 </div>
               </div>
               <div>
                 <p className="text-sm text-gray-600 mb-2">App Engagement</p>
                 <div className="relative h-3 bg-gray-100 rounded-full flex items-center">
                   <div className="absolute left-[20%] w-3 h-3 rounded-full bg-blue-600"></div>
                   <div className="absolute left-[40%] w-2 h-2 rounded-full bg-blue-400"></div>
                   <div className="absolute left-[65%] w-2 h-2 rounded-full bg-red-400"></div>
                   <div className="absolute left-[85%] w-2 h-2 rounded-full bg-red-600"></div>
                   <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-300"></div>
                 </div>
               </div>
            </div>
            <p className="text-sm text-gray-500 italic mt-6">High SHAP values indicate feature values that push the prediction towards churn.</p>
          </div>
        </div>

        {/* AI Insight Popup (Floating like the mockup) */}
        <div className="absolute top-[380px] right-8 w-80 bg-white rounded-xl shadow-2xl border border-purple-100 p-6 z-10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2 text-purple-600 font-bold">
              <Sparkles size={18} /> AI Insights
            </div>
            <button className="text-gray-400 hover:text-gray-600"><CloseIcon /></button>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            Contract tenure is the #1 predictor of churn today. 14% of monthly subscribers have a probability score &gt;80%.
          </p>
          <button className="w-full bg-purple-600 text-white font-medium py-2.5 rounded-lg hover:bg-purple-700 transition-colors">
            Generate Strategy
          </button>
        </div>

        {/* Risk Table Controls */}
        <div className="bg-white rounded-t-xl border border-gray-200 border-b-0 p-4 flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Risk Level</span>
            <select className="border border-gray-200 rounded-lg text-sm px-3 py-1.5 outline-none">
              <option>All Risks</option>
            </select>
          </div>
          <div className="flex-1 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Probability Range</span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full relative">
              <div className="absolute left-[10%] right-[30%] bg-blue-600 h-full rounded-full"></div>
              <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-sm"></div>
              <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <span className="text-sm font-medium text-gray-700">0%</span>
          </div>
        </div>

        {/* Risk Table */}
        <div className="bg-white rounded-b-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-xs font-bold uppercase text-gray-700 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Customer Name</th>
                <th className="px-6 py-4">Churn Probability</th>
                <th className="px-6 py-4">Risk Category</th>
                <th className="px-6 py-4">Revenue Value</th>
                <th className="px-6 py-4">Recommended Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <RiskRow id="#C-84920" name="Avery Thompson" img="1" prob={92} conf="±1.2% conf" risk="HIGH RISK" rev="$1,240" action="Schedule Call" btnColor="bg-blue-600 text-white" />
              <RiskRow id="#C-84921" name="Marcus Reed" img="2" prob={48} conf="±3.5% conf" risk="MEDIUM RISK" rev="$850" action="Send Offer" btnColor="bg-purple-500 text-white" riskColor="bg-amber-100 text-amber-700" probColor="bg-amber-500" />
              <RiskRow id="#C-84922" name="Elena Vasilev" img="3" prob={12} conf="±0.5% conf" risk="LOW RISK" rev="$2,100" action="No Action" btnColor="bg-white border border-gray-200 text-gray-700" riskColor="bg-emerald-100 text-emerald-700" probColor="bg-emerald-500" />
            </tbody>
          </table>
          <div className="p-4 border-t border-gray-200 flex justify-between items-center text-sm text-gray-500">
             <span>Showing 1-10 of 1,284 customers</span>
             <div className="flex gap-1">
               <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">&lt;</button>
               <button className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded">1</button>
               <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">2</button>
               <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">3</button>
               <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">&gt;</button>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function FeatureBar({ label, value, color }: { label: string, value: string, color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm font-medium mb-2">
        <span className="text-gray-900">{label}</span>
        <span className="text-gray-900">{value} Impact</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: value }}></div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function RiskRow({ id, name, img, prob, conf, risk, rev, action, btnColor, riskColor="bg-red-100 text-red-600", probColor="bg-red-600" }: any) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 font-medium text-gray-600">{id}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <img src={`https://i.pravatar.cc/150?img=${img}`} className="w-8 h-8 rounded-full shadow-sm" alt=""/>
          <span className="font-bold text-gray-900 text-base">{name}</span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-col gap-1 w-32">
          <div className="flex items-center gap-2">
            <span className={`font-bold ${prob > 80 ? 'text-red-600' : prob > 30 ? 'text-amber-500' : 'text-emerald-500'}`}>{prob}%</span>
            <span className="text-[10px] text-gray-400">{conf}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className={`h-full ${probColor}`} style={{ width: `${prob}%` }}></div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider ${riskColor}`}>{risk}</span>
      </td>
      <td className="px-6 py-4 font-medium text-gray-900">
        {rev} <span className="font-normal text-gray-400 text-xs">/ mo</span>
      </td>
      <td className="px-6 py-4">
        <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors w-full ${btnColor}`}>
          {action}
        </button>
      </td>
    </tr>
  );
}

function DownloadIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
}

function CloseIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>
}
