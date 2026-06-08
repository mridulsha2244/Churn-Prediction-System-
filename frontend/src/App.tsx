import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import RetentionDashboard from './pages/RetentionDashboard';
import CustomerAnalytics from './pages/CustomerAnalytics';
import AiPrediction from './pages/AiPrediction';
import RetentionStrategies from './pages/RetentionStrategies';
import ModelEvaluation from './pages/ModelEvaluation';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-slate-50 font-sans text-gray-900 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative">
          <Routes>
            <Route path="/" element={<RetentionDashboard />} />
            <Route path="/analytics" element={<CustomerAnalytics />} />
            <Route path="/predictions" element={<AiPrediction />} />
            <Route path="/strategies" element={<RetentionStrategies />} />
            <Route path="/evaluation" element={<ModelEvaluation />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
