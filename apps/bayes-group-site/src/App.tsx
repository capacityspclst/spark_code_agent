import * as React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import TrainingPage from './pages/TrainingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import SystemsPage from './pages/SystemsPage';
import EngagementsPage from './pages/EngagementsPage';
import PosterraPage from './pages/PosterraPage';
import PosterraCapabilitiesPage from './pages/PosterraCapabilitiesPage';
import PosterraArchitecturePage from './pages/PosterraArchitecturePage';
import PosterraCodePage from './pages/PosterraCodePage';
import StarterKitsPage from './pages/StarterKitsPage';
import ToolsPage from './pages/ToolsPage';
import SkillBuilderPage from './pages/SkillBuilderPage';
import PrivacyPage from './pages/PrivacyPage';
import InsightsPage from './pages/InsightsPage';
import ArticlePage from './pages/ArticlePage';
import ServiceLinePage from './pages/ServiceLinePage';
import SolutionsPage from './pages/SolutionsPage';
import IndustriesPage from './pages/IndustriesPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/solutions' element={<SolutionsPage />} />
        <Route path='/industries' element={<IndustriesPage />} />
        <Route path='/services' element={<ServicesPage />} />
        <Route path='/services/:slug' element={<ServiceLinePage />} />
        <Route path='/posterra' element={<PosterraPage />} />
        <Route path='/posterra/capabilities' element={<PosterraCapabilitiesPage />} />
        <Route path='/posterra/architecture' element={<PosterraArchitecturePage />} />
        <Route path='/posterra/code' element={<PosterraCodePage />} />
        <Route path='/posterra/starter-kits' element={<StarterKitsPage />} />
        <Route path='/tools' element={<ToolsPage />} />
        <Route path='/tools/skill-builder' element={<SkillBuilderPage />} />
        <Route path='/privacy' element={<PrivacyPage />} />
        {/* Old address: the host answers 301 (public/_redirects); this covers in-app links and local dev. */}
        <Route path='/products' element={<Navigate to='/posterra' replace />} />
        <Route path='/systems' element={<SystemsPage />} />
        <Route path='/training' element={<TrainingPage />} />
        <Route path='/engagements' element={<EngagementsPage />} />
        <Route path='/about' element={<AboutPage />} />
        <Route path='/contact' element={<ContactPage />} />
        <Route path='/insights' element={<InsightsPage />} />
        {/* Research moved onto /insights (founder 2026-12-07); public/_redirects answers 301. */}
        <Route path='/insights/research' element={<Navigate to='/insights' replace />} />
        <Route path='/insights/:slug' element={<ArticlePage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
