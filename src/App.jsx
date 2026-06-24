import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RBACProvider } from './context/RBACContext';
import TopBar from './components/TopBar';
import LeftRail from './components/LeftRail';
import DenialModal from './components/DenialModal';
import Home from './pages/Home';
import AdvisorHub from './pages/AdvisorHub';
import AuditTrail from './pages/AuditTrail';
import NewsPage from './pages/NewsPage';
import LearnPage from './pages/LearnPage';
import Governance from './pages/Governance';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <LeftRail />
        <main className="flex-1 flex flex-col overflow-hidden">
          {children}
        </main>
      </div>
      <DenialModal />
    </div>
  );
}

export default function App() {
  return (
    <RBACProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/advisor/:advisorId" element={<AdvisorHub />} />
            <Route path="/audit" element={<AuditTrail />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/governance" element={<Governance />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </RBACProvider>
  );
}
