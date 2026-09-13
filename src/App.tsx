import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import { UserRole } from './types';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { LandingPage } from './components/landing/LandingPage';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';

// Student views
import { StudentDashboard } from './components/student/StudentDashboard';
import { StudentApplications } from './components/student/StudentApplications';
import { StudentProgress } from './components/student/StudentProgress';
import { StudentReports } from './components/student/StudentReports';
import { StudentDocuments } from './components/student/StudentDocuments';
import { StudentAttendance } from './components/student/StudentAttendance';
import { StudentEvaluations } from './components/student/StudentEvaluations';

// Supervisor views
import { SupervisorDashboard } from './components/supervisor/SupervisorDashboard';
import { SupervisorEvaluationForm } from './components/supervisor/SupervisorEvaluationForm';

// Coordinator views
import { CoordinatorDashboard } from './components/coordinator/CoordinatorDashboard';
import { CoordinatorStudents } from './components/coordinator/CoordinatorStudents';
import { CoordinatorApplications } from './components/coordinator/CoordinatorApplications';
import { CoordinatorPositions } from './components/coordinator/CoordinatorPositions';

// Partner view
import { PartnerDashboard } from './components/partner/PartnerDashboard';

// Admin / HOD view
import { AdminDashboard } from './components/admin/AdminDashboard';

// Shared views
import { NotificationsView } from './components/common/NotificationsView';
import { MessagesView } from './components/common/MessagesView';
import { ProfileView } from './components/common/ProfileView';
import { SettingsView } from './components/common/SettingsView';

const AuthenticatedApp: React.FC = () => {
  const { currentUser } = useAuth();
  const [currentTab, setCurrentTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [evaluatingStudentId, setEvaluatingStudentId] = useState<string | null>(null);

  // Switch tab and close mobile sidebar
  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
    setSidebarOpen(false);
  };

  const renderContent = () => {
    const role = currentUser?.role || 'STUDENT';

    switch (currentTab) {
      // 1. Dashboard
      case 'dashboard':
        if (role === 'STUDENT') {
          return <StudentDashboard onNavigateTab={handleNavigate} />;
        } else if (role === 'SUPERVISOR') {
          return (
            <SupervisorDashboard
              onNavigateTab={handleNavigate}
              onOpenEvaluationModal={(id) => setEvaluatingStudentId(id)}
            />
          );
        } else if (role === 'COORDINATOR') {
          return <CoordinatorDashboard onNavigateTab={handleNavigate} />;
        } else if (role === 'PARTNER' || role === 'PARTNER_ORG') {
          return <PartnerDashboard />;
        } else if (role === 'ADMIN' || role === 'ADMIN_HOD') {
          return <AdminDashboard />;
        }
        return <StudentDashboard onNavigateTab={handleNavigate} />;

      // 2. Applications
      case 'applications':
        if (role === 'STUDENT') {
          return <StudentApplications />;
        } else if (role === 'COORDINATOR') {
          return <CoordinatorApplications />;
        } else if (role === 'PARTNER' || role === 'PARTNER_ORG') {
          return <PartnerDashboard />;
        } else {
          return <CoordinatorApplications />;
        }

      // 3. Internship Positions Catalog
      case 'positions':
      case 'organizations':
        if (role === 'STUDENT') {
          return <StudentApplications />;
        }
        return <CoordinatorPositions />;

      // 4. Students Directory
      case 'students':
      case 'interns':
      case 'supervisors':
        if (role === 'SUPERVISOR') {
          return (
            <SupervisorDashboard
              onNavigateTab={handleNavigate}
              onOpenEvaluationModal={(id) => setEvaluatingStudentId(id)}
            />
          );
        } else if (role === 'PARTNER' || role === 'PARTNER_ORG') {
          return <PartnerDashboard />;
        }
        return <CoordinatorStudents />;

      // 5. Progress Tracking
      case 'progress':
      case 'internship':
        return <StudentProgress />;

      // 6. Reports
      case 'reports':
        return <StudentReports />;

      // 7. Attendance
      case 'attendance':
        return <StudentAttendance />;

      // 8. Evaluations
      case 'evaluations':
        if (role === 'SUPERVISOR') {
          return (
            <SupervisorDashboard
              onNavigateTab={handleNavigate}
              onOpenEvaluationModal={(id) => setEvaluatingStudentId(id)}
            />
          );
        }
        return <StudentEvaluations />;

      // 9. Documents
      case 'documents':
        return <StudentDocuments />;

      // 10. Admin & User Management
      case 'users':
      case 'audit':
        return <AdminDashboard />;

      // 11. Notifications
      case 'notifications':
        return <NotificationsView onNavigateTab={handleNavigate} />;

      // 12. Messages
      case 'messages':
        return <MessagesView />;

      // 13. Profile
      case 'profile':
        return <ProfileView />;

      // 14. Settings
      case 'settings':
        return <SettingsView />;

      default:
        return <StudentDashboard onNavigateTab={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      {/* Top Application Header */}
      <Header
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        currentTab={currentTab}
        onNavigateTab={handleNavigate}
      />

      <div className="flex-1 flex">
        {/* Left Role-Based Sidebar */}
        <Sidebar
          currentTab={currentTab}
          onSelectTab={handleNavigate}
          isOpen={sidebarOpen}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        {/* Main Routed Content Area */}
        <main className="flex-1 lg:pl-64 flex flex-col min-w-0 transition-all duration-200">
          <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Supervisor Evaluation Modal */}
      {evaluatingStudentId && (
        <SupervisorEvaluationForm
          studentId={evaluatingStudentId}
          onClose={() => setEvaluatingStudentId(null)}
        />
      )}
    </div>
  );
};

const RootApp: React.FC = () => {
  const { currentUser } = useAuth();
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);
  const [selectedDemoRole, setSelectedDemoRole] = useState<UserRole | undefined>(undefined);

  if (currentUser) {
    return <AuthenticatedApp />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <LandingPage
        onLoginClick={() => {
          setSelectedDemoRole(undefined);
          setAuthModal('login');
        }}
        onRegisterClick={() => {
          setAuthModal('register');
        }}
        onSelectRoleDemo={(roleStr) => {
          setSelectedDemoRole(roleStr as UserRole);
          setAuthModal('login');
        }}
      />

      {/* Auth Modals */}
      {authModal === 'login' && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative max-w-md w-full">
            <LoginForm
              defaultRole={selectedDemoRole}
              onSuccess={() => setAuthModal(null)}
              onSwitchToRegister={() => setAuthModal('register')}
              onForgotPassword={() => {}}
            />
            <button
              type="button"
              onClick={() => setAuthModal(null)}
              className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 rounded-full text-slate-500 hover:text-slate-900 flex items-center justify-center shadow-md text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {authModal === 'register' && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative max-w-md w-full">
            <RegisterForm
              onSuccess={() => setAuthModal(null)}
              onSwitchToLogin={() => setAuthModal('login')}
            />
            <button
              type="button"
              onClick={() => setAuthModal(null)}
              className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-slate-200 rounded-full text-slate-500 hover:text-slate-900 flex items-center justify-center shadow-md text-sm font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <RootApp />
      </AppProvider>
    </AuthProvider>
  );
}
