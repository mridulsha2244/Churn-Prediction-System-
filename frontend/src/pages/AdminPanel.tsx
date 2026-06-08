import { Database, Webhook, Key } from 'lucide-react';

export default function AdminPanel() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Platform Administration</h1>
        <p className="text-gray-500 mt-1">Manage system integrations, machine learning models, and security settings.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* ML Model Management */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
            <Database className="text-brand-blue" />
            <h2 className="font-bold text-gray-800">ML Pipeline Management</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <div>
                <p className="font-semibold text-gray-900">Current Model</p>
                <p className="text-sm text-gray-500">LogisticRegression (AUC: 0.8490)</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
            </div>
            <div>
              <button className="w-full bg-brand-blue text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Trigger Retraining Pipeline
              </button>
              <p className="text-xs text-gray-400 mt-2 text-center">Retraining will query the latest dataset and run GridSearch across 3 base models.</p>
            </div>
          </div>
        </div>

        {/* API & Webhooks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
            <Webhook className="text-brand-accent" />
            <h2 className="font-bold text-gray-800">API & Integrations</h2>
          </div>
          <div className="p-6 space-y-4">
             <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <div>
                <p className="font-semibold text-gray-900">CRM Webhook Endpoint</p>
                <p className="text-sm text-gray-500">https://api.churnguard.io/v1/webhooks/crm</p>
              </div>
            </div>
            <div>
              <button className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <Key size={16} /> Generate API Key
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
