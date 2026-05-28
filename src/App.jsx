import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeContext } from './themes/ThemeContext.jsx';
import HomePage from './pages/HomePage.jsx';
import QuizModePage from './pages/QuizModePage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import RoadmapPage from './pages/RoadmapPage.jsx';
import SimulatorEntryPage from './pages/SimulatorEntryPage.jsx';
import SimulatorPage from './pages/SimulatorPage.jsx';
import LoadingPage from './pages/LoadingPage.jsx';

export default function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme === 'youth' ? 'bg-youth-bg min-h-screen' : 'bg-pro-bg min-h-screen'}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/quiz" element={<QuizModePage />} />
        <Route path="/quiz/start" element={<QuizPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/simulator" element={<SimulatorEntryPage />} />
        <Route path="/simulator/play" element={<SimulatorPage />} />
        <Route path="/loading" element={<LoadingPage />} />
      </Routes>
    </div>
  );
}
