import { useState } from 'react';
import { Search, Filter, AlertTriangle, CheckCircle, Zap } from 'lucide-react';

export default function CustomerList() {
  const [customers] = useState([
    { id: '7590-VHVEG', plan: 'Month-to-month', mrr: 29.85, risk: 'HIGH', probability: '84%', recommendation: 'Offer 10% Discount' },
    { id: '5575-GNVDE', plan: 'One year', mrr: 56.95, risk: 'LOW', probability: '12%', recommendation: 'None' },
    { id: '3668-QPYBK', plan: 'Month-to-month', mrr: 53.85, risk: 'MEDIUM', probability: '54%', recommendation: 'Upgrade to Annual' },
    { id: '7795-CFOCW', plan: 'One year', mrr: 42.30, risk: 'LOW', probability: '8%', recommendation: 'None' },
    { id: '9237-HQITU', plan: 'Month-to-month', mrr: 70.70, risk: 'HIGH', probability: '91%', recommendation: 'Schedule CSM Call' },
  ]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customer Action Center</h1>
          <p className="text-gray-500 mt-1">Review ML predictions and execute retention strategies.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by ID..." 
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
            />
          </div>
          <button className="flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50">
            <Filter size={20} /> Filter Risk
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 font-medium text-sm">
              <th className="p-4">Customer ID</th>
              <th className="p-4">Contract Plan</th>
              <th className="p-4">Monthly Rev</th>
              <th className="p-4">Risk Tier</th>
              <th className="p-4">Churn Probability</th>
              <th className="p-4">AI Recommendation</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 font-medium text-gray-900">{c.id}</td>
                <td className="p-4 text-gray-600">{c.plan}</td>
                <td className="p-4 text-gray-600">${c.mrr}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    c.risk === 'HIGH' ? 'bg-red-100 text-red-700' :
                    c.risk === 'MEDIUM' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {c.risk === 'HIGH' && <AlertTriangle size={14} />}
                    {c.risk === 'LOW' && <CheckCircle size={14} />}
                    {c.risk}
                  </span>
                </td>
                <td className="p-4 text-gray-900 font-semibold">{c.probability}</td>
                <td className="p-4 text-gray-600 flex items-center gap-2">
                  {c.risk !== 'LOW' && <Zap size={16} className="text-yellow-500" />}
                  {c.recommendation}
                </td>
                <td className="p-4 text-center">
                  <button className="text-brand-blue hover:text-blue-800 font-medium text-sm">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
