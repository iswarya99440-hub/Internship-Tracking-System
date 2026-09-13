import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Bell,
  Search,
  User,
  LogOut,
  Settings,
  ChevronDown,
  CheckCircle2,
  Menu,
  Check,
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar?: () => void;
  currentTab: string;
  onNavigateTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  currentTab: _currentTab,
  onNavigateTab,
}) => {
  const { currentUser, logout } = useAuth();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const userNotifications = notifications.filter(
    (n) => !currentUser || n.userId === currentUser.id
  );
  const unreadCount = userNotifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getRoleBadge = () => {
    if (!currentUser) return null;
    const roleLabels: Record<string, { label: string; color: string }> = {
      STUDENT: { label: 'Student Portal', color: 'bg-blue-50 text-blue-700 border-blue-200' },
      SUPERVISOR: { label: 'Supervisor Portal', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
      COORDINATOR: { label: 'Coordinator Workspace', color: 'bg-purple-50 text-purple-700 border-purple-200' },
      PARTNER: { label: 'Partner Portal', color: 'bg-amber-50 text-amber-700 border-amber-200' },
      PARTNER_ORG: { label: 'Partner Portal', color: 'bg-amber-50 text-amber-700 border-amber-200' },
      ADMIN: { label: 'HOD / Admin Portal', color: 'bg-slate-100 text-slate-800 border-slate-300' },
      ADMIN_HOD: { label: 'HOD / Admin Portal', color: 'bg-slate-100 text-slate-800 border-slate-300' },
    };
    const conf = roleLabels[currentUser.role] || { label: currentUser.role, color: 'bg-gray-100 text-gray-700 border-gray-200' };
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${conf.color}`}>
        {conf.label}
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Mobile Menu Toggle & Logo */}
          <div className="flex items-center gap-3">
            {currentUser && onToggleSidebar && (
              <button
                type="button"
                onClick={onToggleSidebar}
                className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 focus:outline-hidden"
                aria-label="Toggle navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigateTab('dashboard')}>
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/30">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                  Internship Tracking System
                </span>
              </div>
            </div>

            {currentUser && (
              <div className="hidden md:flex ml-3 items-center">
                {getRoleBadge()}
              </div>
            )}
          </div>

          {/* Center: Search Bar */}
          {currentUser && (
            <div className="hidden sm:flex flex-1 max-w-md mx-6">
              <div className="relative w-full">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search internships, reports, students..."
                  className="w-full pl-10 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          )}

          {/* Right: Notification bell, user profile, logout */}
          <div className="flex items-center gap-2 sm:gap-3">
            {currentUser ? (
              <>
                {/* Notifications Bell */}
                <div className="relative" ref={notifRef}>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors focus:outline-hidden"
                    aria-label="View notifications"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-3xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notifications Popover */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900">Notifications</span>
                          {unreadCount > 0 && (
                            <span className="text-3xs font-medium px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                              {unreadCount} new
                            </span>
                          )}
                        </div>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllNotificationsAsRead}
                            className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" /> Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                        {userNotifications.length === 0 ? (
                          <div className="px-4 py-8 text-center text-slate-500 text-xs">
                            No notifications available.
                          </div>
                        ) : (
                          userNotifications.map((notif) => (
                            <div
                              key={notif.id}
                              onClick={() => {
                                markNotificationAsRead(notif.id);
                                if (notif.link) {
                                  onNavigateTab(notif.link);
                                  setShowNotifications(false);
                                }
                              }}
                              className={`px-4 py-3 hover:bg-slate-50 cursor-pointer transition-colors ${
                                !notif.isRead ? 'bg-blue-50/40' : ''
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className={`text-xs font-semibold ${!notif.isRead ? 'text-blue-900' : 'text-slate-800'}`}>
                                  {notif.title}
                                </span>
                                <span className="text-3xs text-slate-400 whitespace-nowrap">
                                  {notif.createdAt.slice(11)}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                                {notif.message}
                              </p>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="px-4 py-2 border-t border-slate-100 text-center bg-slate-50/50">
                        <button
                          onClick={() => {
                            onNavigateTab('notifications');
                            setShowNotifications(false);
                          }}
                          className="text-xs text-slate-600 hover:text-blue-600 font-medium"
                        >
                          View all notifications
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* User Profile dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    type="button"
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-2.5 p-1 sm:px-2.5 sm:py-1.5 rounded-lg hover:bg-slate-100 transition-colors focus:outline-hidden"
                  >
                    {currentUser.avatarUrl ? (
                      <img
                        src={currentUser.avatarUrl}
                        alt={`${currentUser.firstName} ${currentUser.lastName}`}
                        className="w-8 h-8 rounded-full object-cover border border-slate-200"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                        {currentUser.firstName[0]}
                      </div>
                    )}
                    <div className="hidden md:block text-left">
                      <span className="text-xs font-semibold text-slate-800 block leading-tight">
                        {currentUser.firstName} {currentUser.lastName}
                      </span>
                      <span className="text-3xs text-slate-500 block">
                        {currentUser.email}
                      </span>
                    </div>
                    <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
                  </button>

                  {/* Profile Dropdown menu */}
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="text-xs font-semibold text-slate-900">
                          {currentUser.firstName} {currentUser.lastName}
                        </p>
                        <p className="text-3xs text-slate-500 truncate">{currentUser.email}</p>
                        <div className="mt-1.5">{getRoleBadge()}</div>
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateTab('profile');
                            setShowProfileMenu(false);
                          }}
                          className="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 text-left"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>My Profile</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateTab('settings');
                            setShowProfileMenu(false);
                          }}
                          className="w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5 text-left"
                        >
                          <Settings className="w-4 h-4 text-slate-400" />
                          <span>Settings</span>
                        </button>
                      </div>

                      <div className="border-t border-slate-100 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setShowProfileMenu(false);
                            logout();
                            onNavigateTab('home');
                          }}
                          className="w-full px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2.5 text-left font-medium"
                        >
                          <LogOut className="w-4 h-4 text-red-500" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Public / Unauthenticated Header buttons */
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateTab('login')}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab('register')}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs shadow-blue-500/20 transition-all flex items-center gap-1.5"
                >
                  <span>Register</span>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
