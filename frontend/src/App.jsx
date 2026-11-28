import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import LandingPage from './pages/LandingPage';
import AssistantPage from './pages/AssistantPage';
import SchemesPage from './pages/SchemesPage';
import EligibilityPage from './pages/EligibilityPage';
import ScannerPage from './pages/ScannerPage';
import FormsPage from './pages/FormsPage';
import TrackerPage from './pages/TrackerPage';
import WhatsappPage from './pages/WhatsappPage';
import DashboardPage from './pages/DashboardPage';
import LanguagesPage from './pages/LanguagesPage';

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
        <Route path="/schemes" element={<SchemesPage />} />
        <Route path="/eligibility" element={<EligibilityPage />} />
        <Route path="/scanner" element={<ScannerPage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="/tracker" element={<TrackerPage />} />
        <Route path="/whatsapp" element={<WhatsappPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/languages" element={<LanguagesPage />} />
      </Routes>
    </AppProvider>
  );
}
