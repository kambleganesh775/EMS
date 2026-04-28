import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ElectionGuide from './pages/ElectionGuide';
import ElectionTypes from './pages/ElectionTypes';
import Candidates from './pages/Candidates';
import Voters from './pages/Voters';
import AIChat from './pages/AIChat';
import OCRScanner from './pages/OCRScanner';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/guide" element={<ElectionGuide />} />
            <Route path="/types" element={<ElectionTypes />} />
            <Route path="/candidates" element={<Candidates />} />
            <Route path="/voters" element={<Voters />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/scanner" element={<OCRScanner />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
