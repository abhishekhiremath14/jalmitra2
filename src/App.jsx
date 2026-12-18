
import { useCallback, useEffect, useState } from 'react';

import { ConfirmDialog } from './components/common/ConfirmDialog.jsx';
import { Sidebar } from './components/layout/Sidebar.jsx';
import { TopBar } from './components/layout/TopBar.jsx';

import { DEFAULT_PANCHAYAT_MEMBER } from './data/mockData.js';

import { AlertsPage } from './pages/AlertsPage.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { DevicesPage } from './pages/DevicesPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';

import { waterPortalApi } from './services/api.js';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => waterPortalApi.getAuthSession()
  );

  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const [devices, setDevices] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [member, setMember] = useState(DEFAULT_PANCHAYAT_MEMBER);

  const [timeframe, setTimeframe] = useState('24h');
  const [historyData, setHistoryData] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isChartLoading, setIsChartLoading] = useState(false);

  // Load dashboard information from the API
  const loadDashboardData = useCallback(async () => {
    setIsLoading(true);

    const [deviceResult, alertResult, profileResult, historyResult] =
      await Promise.all([
        waterPortalApi.getDevices(),
        waterPortalApi.getAlerts(),
        waterPortalApi.getProfile(),
        waterPortalApi.getHistoricalTrends('24h'),
      ]);

    if (deviceResult.success) {
      setDevices(deviceResult.data);
    }

    if (alertResult.success) {
      setAlerts(alertResult.data);
    }

    if (profileResult.success) {
      setMember(profileResult.data);
    }

    if (historyResult.success) {
      setHistoryData(historyResult.data);
    }

    setIsLoading(false);
  }, []);

  // Load data whenever the user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated, loadDashboardData]);

  // Change the chart's selected time period
  const handleTimeframeChange = async (newTimeframe) => {
    setTimeframe(newTimeframe);
    setIsChartLoading(true);

    const result = await waterPortalApi.getHistoricalTrends(newTimeframe);

    if (result.success) {
      setHistoryData(result.data);
    }

    setIsChartLoading(false);
  };

  // Refresh the latest dashboard information
  const handleRefreshDashboard = async () => {
    const [deviceResult, alertResult, historyResult] = await Promise.all([
      waterPortalApi.getDevices(),
      waterPortalApi.getAlerts(),
      waterPortalApi.getHistoricalTrends(timeframe),
    ]);

    if (deviceResult.success) {
      setDevices(deviceResult.data);
    }

    if (alertResult.success) {
      setAlerts(alertResult.data);
    }

    if (historyResult.success) {
      setHistoryData(historyResult.data);
    }
  };

  // Synchronize a selected device
  const handleSyncDevice = async (deviceId) => {
    const result = await waterPortalApi.refreshDeviceSync(deviceId);

    if (result.success) {
      setDevices(result.data);
    }
  };

  // Update the status of an alert
  const handleUpdateAlertStatus = async (alertId, status) => {
    const result = await waterPortalApi.updateAlertStatus(alertId, status);

    if (result.success) {
      setAlerts(result.data);
    }
  };

  // Save changes made to the member profile
  const handleSaveProfile = async (updatedProfile) => {
    const result = await waterPortalApi.updateProfile(updatedProfile);

    if (result.success) {
      setMember(result.data);
    }
  };

  // Sign out of the application
  const handleLogout = () => {
    waterPortalApi.setAuthSession(false);

    setShowLogoutDialog(false);
    setIsAuthenticated(false);
  };

  // Handle successful login
  const handleLoginSuccess = () => {
    waterPortalApi.setAuthSession(true);

    setActivePage('dashboard');
    setIsAuthenticated(true);
  };

  // Show the login screen if the user is not signed in
  if (!isAuthenticated) {
    return (
      <LoginPage
        defaultMemberId={member.memberId}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  // Count alerts that still need attention
  const activeAlertsCount = alerts.filter(
    (alert) => alert.status !== 'Resolved'
  ).length;

  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900">

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onRequestLogout={() => setShowLogoutDialog(true)}
        activeAlertsCount={activeAlertsCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-[256px]">

        <TopBar
          activePage={activePage}
          member={member}
          alerts={alerts}
          onNavigate={setActivePage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8">

          {activePage === 'dashboard' && (
            <DashboardPage
              devices={devices}
              alerts={alerts}
              historyData={historyData}
              timeframe={timeframe}
              onTimeframeChange={handleTimeframeChange}
              isLoading={isLoading}
              isChartLoading={isChartLoading}
              onRefreshDashboard={handleRefreshDashboard}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'devices' && (
            <DevicesPage
              devices={devices}
              isLoading={isLoading}
              onSyncDevice={handleSyncDevice}
            />
          )}

          {activePage === 'alerts' && (
            <AlertsPage
              alerts={alerts}
              isLoading={isLoading}
              onUpdateAlertStatus={handleUpdateAlertStatus}
            />
          )}

          {activePage === 'profile' && (
            <ProfilePage
              member={member}
              onSaveProfile={handleSaveProfile}
            />
          )}

        </main>

        <footer className="border-t border-slate-200/80 bg-white px-4 py-3.5 text-xs text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 sm:flex-row">

            <span>
              Smart Water Quality Monitoring System · {member.panchayatName}
            </span>

            <span>
              Smart Monitoring, Safe Drinking Water, Healthy Villages.
            </span>

          </div>
        </footer>
      </div>

      <ConfirmDialog
        isOpen={showLogoutDialog}
        title="Confirm Logout"
        message="Are you sure you want to sign out of the Smart Water Quality Monitoring System? You can sign back in anytime with your Panchayat Member ID."
        confirmLabel="Logout"
        cancelLabel="Cancel"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutDialog(false)}
      />

    </div>
  );
}
