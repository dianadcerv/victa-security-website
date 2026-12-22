import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import ClearArmorPage from './pages/ClearArmorPage';
import TruArmorPage from './pages/TruArmorPage';
import TruArmorRedirect from './pages/TruArmorRedirect';
import GovernmentPage from './pages/GovernmentPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import DiscoveryIntake from './pages/DiscoveryIntake';
import DiscoveryPage from './pages/DiscoveryPage';
import SecurityLaminateVsSecurityFilmPage from './pages/SecurityLaminateVsSecurityFilmPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/clear-armor" element={<ClearArmorPage />} />
        <Route path="/truarmor" element={<TruArmorPage />} />
        <Route path="/tru-armor" element={<TruArmorRedirect />} />
        <Route path="/government" element={<GovernmentPage />} />
        <Route path="/government/capabilities" element={<CapabilitiesPage />} />
        <Route
          path="/security-laminate-vs-security-film"
          element={<SecurityLaminateVsSecurityFilmPage />}
        />
      </Route>
      <Route path="/intake/:clientSlug" element={<DiscoveryIntake />} />
      <Route path="/discovery" element={<DiscoveryPage />} />
    </Routes>
  );
}