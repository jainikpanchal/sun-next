import { Route, Routes } from 'react-router-dom';
import { ROUTES } from '../../../shared-ui/config/app.config.js';
import { ProtectedRoute, GuestRoute } from '../../../shared-ui/guards/LoginGuard.jsx';
import { HomePage } from '../pages/HomePage.jsx';
import { LoginPage } from '../pages/LoginPage.jsx';
import { RegisterPage } from '../pages/RegisterPage.jsx';
import { DashboardPage } from '../pages/DashboardPage.jsx';
import { SolarPanelsPage } from '../pages/SolarPanelsPage.jsx';
import { SolarBatteriesPage } from '../pages/SolarBatteriesPage.jsx';
import { SmartAirConditioningPage } from '../pages/SmartAirConditioningPage.jsx';
import { HotWaterPage } from '../pages/HotWaterPage.jsx';
import { LedPage } from '../pages/LedPage.jsx';
import { RebateEligibilityPage } from '../pages/RebateEligibilityPage.jsx';
import { CheckEligibilityPage } from '../pages/CheckEligibilityPage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';

export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.SOLAR_PANELS} element={<SolarPanelsPage />} />
      <Route path={ROUTES.SOLAR_BATTERIES} element={<SolarBatteriesPage />} />
      <Route path={ROUTES.AIR_CONDITIONING} element={<SmartAirConditioningPage />} />
      <Route path={ROUTES.HOT_WATER} element={<HotWaterPage />} />
      <Route path={ROUTES.LED} element={<LedPage />} />
      <Route path={ROUTES.REBATES} element={<RebateEligibilityPage />} />
      <Route path={ROUTES.CHECK_ELIGIBILITY} element={<CheckEligibilityPage />} />
      <Route
        path={ROUTES.LOGIN}
        element={
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        }
      />
      <Route
        path={ROUTES.REGISTER}
        element={
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        }
      />
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
