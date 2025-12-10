import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from 'pages/home';
import CostingCalculator from 'pages/tools/CostingCalculator';
import ErrorBoundary from 'components/ErrorBoundary';
import PageTitle from 'components/PageTitle';
import { ROUTES } from 'utils/constants';

function App() {
  return (
    <ErrorBoundary>
      <PageTitle />
      <Routes>
        {/* Public routes */}
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route
          path={ROUTES.TOOLS.COSTING_CALCULATOR}
          element={<CostingCalculator />}
        />
      </Routes>
    </ErrorBoundary>
  );
}

export default App;
