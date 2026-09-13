import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  CalendarCheck2,
  TrendingUp,
  Award,
  FolderLock,
  MessageSquare,
  Users,
  Building2,
  ShieldCheck,
  History,
  Settings,
  Bell,
  LogOut,
  UserCheck,
  CheckCircle,
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  isOpen,
  onCloseMobile,
}) => {
  const { currentUser, logout } = useAuth();
  const { notifications, messages, applications, reports } = useApp();

  if (!currentUser) return null;

  const unreadNotifs = notifications.filter((n) => n.userId === currentUser.id && !n.isRead).length;
  const unreadMsgs = messages.filter((m) => m.receiverId === currentUser.id && !m.isRead).length;

  // Counts for badge display
  const pendingApps = applications.filter((a) => a.status === 'PENDING').length;
  const pendingReports = reports.filter((r) => r.status === 'SUBMITTED').length;

  interface NavItem {
    id: string;
    label: string;
    icon: React.ElementType;
    badge?: number | string;
  }

  const getNavItems = (): NavItem[] => {
    switch (currentUser.role) {
      case 'STUDENT':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'applications', label: 'My Applications', icon: Briefcase, badge: applications.filter(a => a.studentId === currentUser.id).length },
          { id: 'internship', label: 'My Internship', icon: CheckCircle },
          { id: 'documents', label: 'Documents', icon: FolderLock },
          { id: 'progress', label: 'Progress Tracking', icon: TrendingUp },
          { id: 'reports', label: 'Reports', icon: FileText },
          { id: 'evaluations', label: 'Evaluations', icon: Award },
          { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
          { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMsgs > 0 ? unreadMsgs : undefined },
          { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : undefined },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'SUPERVISOR':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'interns', label: 'Assigned Interns', icon: Users },
          { id: 'attendance', label: 'Attendance Tracking', icon: CalendarCheck2 },
          { id: 'progress', label: 'Progress Monitoring', icon: TrendingUp },
          { id: 'reports', label: 'Report Reviews', icon: FileText, badge: pendingReports > 0 ? pendingReports : undefined },
          { id: 'evaluations', label: 'Student Evaluations', icon: Award },
          { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMsgs > 0 ? unreadMsgs : undefined },
          { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs > 0 ? unreadNotifs : undefined },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'COORDINATOR':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'students', label: 'Students', icon: Users },
          { id: 'supervisors', label: 'Supervisors', icon: UserCheck },
          { id: 'organizations', label: 'Partner Institutions', icon: Building2 },
          { id: 'positions', label: 'Internships', icon: Briefcase },
          { id: 'applications', label: 'Applications', icon: FileText, badge: pendingApps > 0 ? pendingApps : undefined },
          { id: 'reports', label: 'Reports', icon: FileText },
          { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
          { id: 'evaluations', label: 'Evaluations', icon: Award },
          { id: 'audit', label: 'Audit Logs & Stats', icon: History },
          { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMsgs > 0 ? unreadMsgs : undefined },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'PARTNER':
      case 'PARTNER_ORG':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'positions', label: 'Internship Positions', icon: Briefcase },
          { id: 'applications', label: 'Candidate Applications', icon: FileText, badge: pendingApps > 0 ? pendingApps : undefined },
          { id: 'interns', label: 'Current Interns', icon: Users },
          { id: 'reports', label: 'Reports & Logs', icon: FileText },
          { id: 'evaluations', label: 'Evaluations', icon: Award },
          { id: 'profile', label: 'Company Profile', icon: Building2 },
          { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMsgs > 0 ? unreadMsgs : undefined },
          { id: 'settings', label: 'Settings', icon: Settings },
        ];
      case 'ADMIN':
      case 'ADMIN_HOD':
        return [
          { id: 'dashboard', label: 'HOD Dashboard', icon: LayoutDashboard },
          { id: 'users', label: 'User Management', icon: ShieldCheck },
          { id: 'students', label: 'Students', icon: Users },
          { id: 'supervisors', label: 'Supervisors', icon: UserCheck },
          { id: 'organizations', label: 'Partner Organizations', icon: Building2 },
          { id: 'positions', label: 'Internships', icon: Briefcase },
          { id: 'applications', label: 'Applications', icon: FileText },
          { id: 'reports', label: 'Reports & Viva', icon: FileText },
          { id: 'evaluations', label: 'Evaluations', icon: Award },
          { id: 'audit', label: 'System Audit Logs', icon: History },
          { id: 'settings', label: 'System Settings', icon: Settings },
        ];
      default:
        return [{ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }];
    }
  };

  const navItems = getNavItems();

  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-16 bottom-0 left-0 w-64 bg-white border-r border-slate-200 z-30 transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col justify-between`}
      >
        {/* Navigation list */}
        <div className="overflow-y-auto py-4 px-3 flex-1 space-y-1">
          <div className="px-3 pb-2 text-3xs font-bold text-slate-400 uppercase tracking-wider">
            Navigation Menu
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20 font-semibold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`inline-flex items-center justify-center px-1.5 py-0.5 text-3xs font-bold rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom user quick info & logout */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3 px-2 py-2">
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.firstName}
                className="w-8 h-8 rounded-full object-cover border border-slate-200"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-xs">
                {currentUser.firstName[0]}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-slate-900 truncate">
                {currentUser.firstName} {currentUser.lastName}
              </p>
              <p className="text-3xs text-slate-500 truncate capitalize">
                {currentUser.role.toLowerCase()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => logout()}
              title="Sign Out"
              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
