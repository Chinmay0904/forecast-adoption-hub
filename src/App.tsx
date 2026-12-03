import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { ToastProvider } from './components/common/Toast';
import { EngagementProvider } from './store/engagementStore';
import Overview from './pages/Overview';
import Stakeholders from './pages/Stakeholders';
import Strategy from './pages/Strategy';
import Calendar from './pages/Calendar';
import Messages from './pages/Messages';
import Feedback from './pages/Feedback';
import Escalation from './pages/Escalation';
import Tracking from './pages/Tracking';
import Justification from './pages/Justification';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <EngagementProvider>
      <ToastProvider>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<Overview />} />
              <Route path="stakeholders" element={<Stakeholders />} />
              <Route path="strategy" element={<Strategy />} />
              <Route path="calendar" element={<Calendar />} />
              <Route path="messages" element={<Messages />} />
              <Route path="feedback" element={<Feedback />} />
              <Route path="escalation" element={<Escalation />} />
              <Route path="tracking" element={<Tracking />} />
              <Route path="justification" element={<Justification />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </ToastProvider>
    </EngagementProvider>
  );
}
