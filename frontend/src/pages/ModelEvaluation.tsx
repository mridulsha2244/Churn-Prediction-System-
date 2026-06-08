import TopNav from '../components/layout/TopNav';
import { Target, Focus, ScanText, Scale, TrendingUp, Sparkles, Download } from 'lucide-react';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function ModelEvaluation() {
  const barData = {
    labels: ['Logistic Regression', 'Random Forest', 'XGBoost (Champion)'],
    datasets: [
      { label: 'Accuracy', data: [76.5, 88.2, 92.4], backgroundColor: ['#93C5FD', '#3B82F6', '#1D4ED8'] },
      { label: 'Precision', data: [72.1, 85.0, 88.5], backgroundColor: ['#C4B5FD', '#8B5CF6', '#6D28D9'] },
      { label: 'Recall', data: [78.0, 82.1, 84.2], backgroundColor: ['#FDBA74', '#F97316', '#C2410C'] },
    ]
  };

  const lineData = {
    labels: ['0', '0.2', '0.4', '0.6', '0.8', '1.0'],
    datasets: [
      { label: 'XGB (0.94)', data: [0, 0.4, 0.7, 0.85, 0.95, 1.0], borderColor: '#1D4ED8', borderWidth: 3, tension: 0.4 },
      { label: 'RF (0.89)', data: [0, 0.3, 0.6, 0.75, 0.88, 1.0], borderColor: '#8B5CF6', borderWidth: 2, tension: 0.4 },
      { label: 'LR (0.76)', data: [0, 0.2, 0.4, 0.6, 0.75, 1.0], borderColor: '#C2410C', borderWidth: 2, tension: 0.4 },
      { label: 'Baseline', data: [0, 0.2, 0.4, 0.6, 0.8, 1.0], borderColor: '#D1D5DB', borderWidth: 2, borderDash: [5, 5], tension: 0 }
    ]
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50">
      <TopNav title="Model Evaluation" />
      <div className="flex-1 overflow-y-auto p-8 relative">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Model Evaluation & Performance</h1>
            <p className="text-gray-500 mt-1">Technical benchmarking and business impact analysis for churn prediction models.</p>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <EvalCard icon={<Target size={20} className="text-blue-600"/>} iconBg="bg-blue-50" title="Accuracy" value="92.4%" trend="~ 1.2%" trendUp={true} />
          <EvalCard icon={<Focus size={20} className="text-purple-600"/>} iconBg="bg-purple-50" title="Precision" value="88.5%" trend="~ 0.8%" trendUp={true} />
          <EvalCard icon={<ScanText size={20} className="text-orange-600"/>} iconBg="bg-orange-50" title="Recall" value="84.2%" trend="~ 0.4%" trendUp={false} />
          <EvalCard icon={<Scale size={20} className="text-blue-600"/>} iconBg="bg-blue-50" title="F1 Score" value="86.3%" trend="~ 0.5%" trendUp={true} />
          <EvalCard icon={<TrendingUp size={20} className="text-purple-600"/>} iconBg="bg-purple-50" title="ROC-AUC" value="0.94" trend="~ 2.1%" trendUp={true} />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-900">Model Comparison Benchmark</h3>
              <div className="flex gap-4 text-xs font-bold text-gray-700">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-700"></span> Accuracy</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-700"></span> Precision</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-700"></span> Recall</span>
              </div>
            </div>
            <div className="h-64">
              <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { display: false } } }} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">ROC Analysis</h3>
            <div className="h-48">
              <Line data={lineData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 10 } } } }, scales: { x: { display: false }, y: { display: false } } }} />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>False Positive Rate</span>
              <span>True Positive Rate</span>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 relative">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Feature Importance</h3>
            <div className="space-y-4">
              <FeatureBar label="Contract Tenure" value={0.82} />
              <FeatureBar label="Monthly Charges" value={0.64} />
              <FeatureBar label="Support Tickets" value={0.58} />
              <FeatureBar label="Payment Method" value={0.41} />
              <FeatureBar label="Data Usage" value={0.29} />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 mb-6">Confusion Matrices (Test Set)</h3>
            <div className="flex gap-8">
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-2 text-center">Log. Regression</p>
                <div className="grid grid-cols-2 gap-1 h-32">
                  <div className="bg-blue-400 rounded flex items-center justify-center text-white font-bold text-sm">842</div>
                  <div className="bg-blue-200 rounded flex items-center justify-center text-blue-900 font-bold text-sm">158</div>
                  <div className="bg-blue-300 rounded flex items-center justify-center text-blue-900 font-bold text-sm">212</div>
                  <div className="bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">788</div>
                </div>
              </div>
              <div className="flex-1 opacity-40">
                <p className="text-sm text-gray-500 mb-2 text-center">XGBoost</p>
                <div className="grid grid-cols-2 gap-1 h-32">
                  <div className="bg-purple-600 rounded flex items-center justify-center text-white font-bold text-sm">928</div>
                  <div className="bg-purple-200 rounded flex items-center justify-center text-purple-900 font-bold text-sm">72</div>
                  <div className="bg-purple-300 rounded flex items-center justify-center text-purple-900 font-bold text-sm">110</div>
                  <div className="bg-purple-500 rounded flex items-center justify-center text-white font-bold text-sm">890</div>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 text-center mt-4 italic">Diagonal: Correct Predictions &nbsp;&nbsp;&nbsp; Off-Diagonal: Misclassifications</p>
          </div>

          {/* AI Evaluation Insight Overlay */}
          <div className="absolute right-4 bottom-12 w-72 bg-white rounded-xl shadow-xl border border-gray-200 p-5 z-10 hidden lg:block">
            <div className="flex items-center gap-2 text-blue-600 font-bold mb-3">
               <Sparkles size={16} /> AI Evaluation Insight
            </div>
            <p className="text-xs text-gray-700 leading-relaxed mb-4">
              <strong>XGBoost outperforms</strong> in identifying high-value churn segments. Monthly Charges and Contract Tenure remain the most significant risk indicators across all top-tier models.
            </p>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded hover:bg-blue-700">Apply Model</button>
              <button className="border border-gray-200 text-gray-600 text-xs font-bold px-3 py-1.5 rounded hover:bg-gray-50">Details</button>
            </div>
          </div>
        </div>

        {/* Model Leaderboard */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Model Leaderboard</h3>
            <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"><Download size={16}/> Export Report</button>
          </div>
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="bg-white text-xs font-bold uppercase text-gray-500 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Model Name</th>
                <th className="px-6 py-4">Accuracy</th>
                <th className="px-6 py-4">Training Time</th>
                <th className="px-6 py-4">Prediction Latency</th>
                <th className="px-6 py-4">Impact Score</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-medium">
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4"><div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">1</div></td>
                <td className="px-6 py-4 text-gray-900">XGBoost <span className="ml-2 bg-blue-100 text-blue-700 text-[9px] px-1.5 py-0.5 rounded font-bold">CHAMPION</span></td>
                <td className="px-6 py-4">92.4%</td>
                <td className="px-6 py-4 text-gray-500">12.5s</td>
                <td className="px-6 py-4 text-gray-500">1.2ms</td>
                <td className="px-6 py-4 flex items-center gap-2 font-bold text-gray-900">96 <div className="w-16 h-1.5 bg-emerald-500 rounded-full"></div></td>
                <td className="px-6 py-4"><span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-bold tracking-wider">DEPLOYED</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4"><div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs">2</div></td>
                <td className="px-6 py-4 text-gray-900">Random Forest</td>
                <td className="px-6 py-4">88.2%</td>
                <td className="px-6 py-4 text-gray-500">4.5s</td>
                <td className="px-6 py-4 text-gray-500">3.8ms</td>
                <td className="px-6 py-4 flex items-center gap-2 font-bold text-gray-900">82 <div className="w-12 h-1.5 bg-amber-500 rounded-full"></div></td>
                <td className="px-6 py-4"><span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold tracking-wider">STAGING</span></td>
              </tr>
              <tr className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4"><div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-xs">3</div></td>
                <td className="px-6 py-4 text-gray-900">Logistic Regression</td>
                <td className="px-6 py-4">76.5%</td>
                <td className="px-6 py-4 text-gray-500">0.8s</td>
                <td className="px-6 py-4 text-gray-500">0.1ms</td>
                <td className="px-6 py-4 flex items-center gap-2 font-bold text-gray-900">64 <div className="w-8 h-1.5 bg-red-500 rounded-full"></div></td>
                <td className="px-6 py-4"><span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold tracking-wider">ARCHIVED</span></td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function EvalCard({ icon, iconBg, title, value, trend, trendUp }: any) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex flex-col justify-between">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconBg}`}>
          {icon}
        </div>
        <div className={`text-[10px] font-bold px-2 py-1 rounded-full ${trendUp ? 'text-emerald-600 bg-emerald-50' : 'text-red-600 bg-red-50'}`}>
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-wider">{title}</h3>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  );
}

function FeatureBar({ label, value }: { label: string, value: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-bold mb-1">
        <span className="text-gray-700">{label}</span>
        <span className="text-gray-900">{value.toFixed(2)}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className="bg-blue-700 h-2 rounded-full" style={{ width: `${value * 100}%` }}></div>
      </div>
    </div>
  );
}
