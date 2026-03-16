import React, { useState } from 'react';
import AppShell from './components/layout/AppShell';
import LinearRegression from './pages/LinearRegression';
import LogisticRegression from './pages/LogisticRegression';
import KNearestNeighbors from './pages/kNearestNeighbors';
import DecisionTrees from './pages/DecisionTrees';
import RandomForest from './pages/RandomForest';
import RidgeLasso from './pages/RidgeLasso';
import Boosting from './pages/Boosting';
import InterviewPrep from './pages/InterviewPrep';
import MLHistory from './pages/MLHistory';
import {
  LinearRegressionDeepDive,
  LogisticRegressionDeepDive,
  KNNDeepDive,
  DecisionTreeDeepDive,
  RandomForestDeepDive,
  RidgeLassoDeepDive,
  BoostingDeepDive
} from './pages/DeepDive';

function App() {
  const [activePage, setActivePage] = useState('Linear Regression');

  // Basic Routing Logic (Replace with React Router if project scales)
  const path = window.location.pathname;
  const isDeepDive = path.startsWith('/deep-dive/');

  if (isDeepDive) {
    if (path.includes('linear-regression')) return <LinearRegressionDeepDive />;
    if (path.includes('logistic-regression')) return <LogisticRegressionDeepDive />;
    if (path.includes('knn')) return <KNNDeepDive />;
    if (path.includes('decision-trees')) return <DecisionTreeDeepDive />;
    if (path.includes('random-forest')) return <RandomForestDeepDive />;
    if (path.includes('ridge-lasso')) return <RidgeLassoDeepDive />;
    if (path.includes('boosting')) return <BoostingDeepDive />;
  }

  return (
    <AppShell activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'Linear Regression' && <LinearRegression />}
      {activePage === 'Logistic Regression' && <LogisticRegression />}
      {activePage === 'k-Nearest Neighbors' && <KNearestNeighbors />}
      {activePage === 'Decision Trees' && <DecisionTrees />}
      {activePage === 'Random Forest' && <RandomForest />}
      {activePage === 'Ridge & Lasso' && <RidgeLasso />}
      {activePage === 'Boosting' && <Boosting />}
      {activePage === 'Interview Prep' && <InterviewPrep />}
      {activePage === 'History of ML' && <MLHistory />}

      {activePage !== 'Linear Regression' &&
        activePage !== 'Logistic Regression' &&
        activePage !== 'k-Nearest Neighbors' &&
        activePage !== 'Decision Trees' &&
        activePage !== 'Random Forest' &&
        activePage !== 'Ridge & Lasso' &&
        activePage !== 'Boosting' &&
        activePage !== 'Interview Prep' &&
        activePage !== 'History of ML' && (
          <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'Outfit' }}>Algorithm Coming Soon!</h2>
            <p style={{ color: 'var(--text-secondary)' }}>We are currently building the {activePage} module with the same Human-First approach.</p>
          </div>
        )}
    </AppShell>
  );
}

export default App;
