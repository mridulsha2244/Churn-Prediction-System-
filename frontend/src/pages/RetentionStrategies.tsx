import TopNav from '../components/layout/TopNav';
import { Zap } from 'lucide-react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, BarElement, Title, Tooltip, Legend, ArcElement);

export default function RetentionStrategies() {
  const distData = {
    labels: ['Loyalty Program', 'Discounts', 'Premium Support'],
    datasets: [{ data: [42, 28, 15], backgroundColor: ['#2563EB', '#8B5CF6', '#D97706'], borderWidth: 0, cutout: '75%' }]
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-slate-50">
      <TopNav title="Retention Strategies" />
      <div className="flex-1 overflow-y-auto p-8 relative">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Retention Strategies</h1>
            <p className="text-gray-500 mt-1">AI-driven recommendations to maximize customer lifetime value</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
              Export Schedule
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 flex items-center gap-2 transition-colors shadow-sm">
              <Zap size={18} /> Bulk Action
            </button>
          </div>
        </div>

        {/* Strategy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StrategyCard 
            conf="94% CONFIDENCE" badge="Quick Win" badgeColor="bg-blue-100 text-blue-700"
            title="Targeted Discount"
            desc="Offer a 15% annual discount to 240 high-value users nearing contract expiration in Q3."
            val="$142,000" action="Apply Now &gt;"
          />
          <StrategyCard 
            conf="88% CONFIDENCE" badge="Premium Impact" badgeColor="bg-purple-100 text-purple-700"
            title="Loyalty Program"
            desc="Invite 12 enterprise accounts to the 'Elite Circle' program to increase brand advocacy."
            val="$85,500" action="Review List &gt;" actionColor="text-purple-600"
          />
          <StrategyCard 
            conf="81% CONFIDENCE" badge="" badgeColor=""
            title="Service Upgrade"
            desc="Recommend Pro-tier feature set to 65 Basic users showing high activity levels."
            val="$22,400" action="Details &gt;" actionColor="text-gray-600"
          />
        </div>

        {/* Funnel & Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Funnel */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-bold text-gray-900">Retention Success Funnel</h3>
              <InfoIcon />
            </div>
            <div className="flex flex-col items-center w-full space-y-2">
              <div className="bg-blue-50 border-l-4 border-blue-600 w-full p-4 rounded-r-lg flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Identified Risk</span>
                <span className="font-bold text-lg text-gray-900">1,240</span>
              </div>
              <ArrowDown />
              <div className="bg-blue-100 border-l-4 border-blue-600 w-11/12 p-4 rounded-r-lg flex justify-between items-center shadow-sm">
                <span className="text-sm font-medium text-gray-800">Action Taken</span>
                <span className="font-bold text-lg text-gray-900">1,116 <span className="text-sm font-normal text-gray-500">(90%)</span></span>
              </div>
              <ArrowDown />
              <div className="bg-blue-200 border-l-4 border-blue-700 w-5/6 p-4 rounded-r-lg flex justify-between items-center shadow-sm">
                <span className="text-sm font-medium text-gray-800">Customer Engaged</span>
                <span className="font-bold text-lg text-gray-900">837 <span className="text-sm font-normal text-gray-600">(75%)</span></span>
              </div>
              <ArrowDown />
              <div className="bg-blue-600 border-l-4 border-blue-800 w-3/4 p-4 rounded-r-lg flex justify-between items-center shadow-md text-white">
                <span className="text-sm font-bold">Success</span>
                <span className="font-bold text-lg">502 <span className="text-sm font-normal opacity-80">(60%)</span></span>
              </div>
            </div>
          </div>

          {/* Revenue Forecast (Empty State) */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Revenue Saved Forecast</h3>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600"></span> Saved</span>
                <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-100"></span> Projected</span>
              </div>
            </div>
            <div className="h-64 flex flex-col justify-end items-center opacity-40">
              <div className="w-full border-b border-gray-200 mb-2"></div>
              <div className="flex justify-between w-full text-xs text-gray-400 px-4">
                <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>
          </div>

          {/* Action Distribution */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center relative">
            <h3 className="font-bold text-gray-900 text-left mb-6">Action Distribution</h3>
            <div className="h-40 relative flex justify-center">
              <Doughnut data={distData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">5</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wider">Types</span>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Loyalty Program</span><span className="font-bold">42%</span></div>
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Discounts</span><span className="font-bold">28%</span></div>
              <div className="flex justify-between text-sm"><span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-amber-600"></span> Premium Support</span><span className="font-bold">15%</span></div>
            </div>
          </div>
        </div>

        {/* Detailed Recommendations Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Detailed Recommendations</h3>
            <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              All Risk Levels
            </button>
          </div>
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-gray-50 text-[11px] font-bold uppercase text-gray-500 border-b border-gray-200 tracking-wider">
              <tr>
                <th className="px-6 py-4">Customer ID</th>
                <th className="px-6 py-4">Churn Risk</th>
                <th className="px-6 py-4">Suggested Action</th>
                <th className="px-6 py-4">Retention Prob.</th>
                <th className="px-6 py-4">Expected Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <RecRow id="#C-85001" risk="High Risk" action="Loyalty Program" prob={78} rev="$12,500" riskColor="bg-red-100 text-red-600" />
              <RecRow id="#C-85012" risk="Medium Risk" action="Personalized Discount" prob={92} rev="$8,200" riskColor="bg-amber-100 text-amber-700" />
              <RecRow id="#C-85045" risk="High Risk" action="Service Upgrade" prob={65} rev="$24,900" riskColor="bg-red-100 text-red-600" />
              <RecRow id="#C-85099" risk="Medium Risk" action="Premium Support" prob={88} rev="$15,000" riskColor="bg-amber-100 text-amber-700" />
              <RecRow id="#C-85104" risk="Low Risk" action="Contract Renewal" prob={95} rev="$42,300" riskColor="bg-emerald-100 text-emerald-700" />
            </tbody>
          </table>
          <div className="p-4 border-t border-gray-200 flex justify-between items-center text-sm text-gray-500">
             <span>Showing 5 of 24 active recommendations</span>
             <div className="flex gap-4 font-medium">
               <button className="hover:text-gray-900">&lt;</button>
               <button className="hover:text-gray-900">&gt;</button>
             </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-blue-200 hover:bg-blue-700 transition-transform hover:scale-105 cursor-pointer">
          <SparklesIcon />
        </div>

      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function StrategyCard({ conf, badge, badgeColor, title, desc, val, action, actionColor="text-blue-600" }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] font-bold text-blue-600 tracking-wider">{conf}</span>
          {badge && <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColor}`}>{badge}</span>}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">{desc}</p>
      </div>
      <div className="flex justify-between items-end border-t border-gray-100 pt-4">
        <div>
          <span className="text-xl font-bold text-gray-900">{val}</span>
          <span className="text-[10px] text-gray-400 ml-1">est. saved</span>
        </div>
        <button className={`text-sm font-bold hover:underline ${actionColor}`}>{action}</button>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function RecRow({ id, risk, action, prob, rev, riskColor }: any) {
  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-5 font-bold text-gray-700">{id}</td>
      <td className="px-6 py-5">
        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider ${riskColor}`}>{risk}</span>
      </td>
      <td className="px-6 py-5">
        <select className="border border-gray-200 rounded-lg text-sm px-3 py-1.5 outline-none bg-gray-50 text-gray-700">
          <option>{action}</option>
        </select>
      </td>
      <td className="px-6 py-5 w-48">
        <div className="flex flex-col gap-1 w-full">
          <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600" style={{ width: `${prob}%` }}></div>
          </div>
          <span className="text-[10px] font-medium text-gray-500">{prob}% Confidence</span>
        </div>
      </td>
      <td className="px-6 py-5 font-bold text-gray-900 text-base">{rev}</td>
    </tr>
  );
}

function ArrowDown() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
}

function InfoIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
}

function SparklesIcon() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
}
