import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  FileCheck,
  CalendarCheck2,
  TrendingUp,
  Clock,
  Building2,
  UserCheck,
  ArrowRight,
  Award,
  CheckCircle2,
} from 'lucide-react';

interface StudentDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigateTab }) => {
  const { currentUser } = useAuth();
  const { applications, placements, reports, attendance, milestones } = useApp();

  const myApps = applications.filter((a) => a.studentId === currentUser?.id);
  const myPlacement = placements.find((p) => p.studentId === currentUser?.id);
  const myReports = reports.filter((r) => r.studentId === currentUser?.id);
  const myAttendance = attendance.filter((a) => a.studentId === currentUser?.id);

  const presentCount = myAttendance.filter((a) => a.status === 'PRESENT').length;
  const attendanceRate = myAttendance.length > 0 ? Math.round((presentCount / myAttendance.length) * 100) : 100;
  const approvedReports = myReports.filter((r) => r.status === 'APPROVED').length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-3xs font-bold border border-blue-200 uppercase tracking-wide mb-2">
            Academic Session 2025–2026
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Welcome, {currentUser?.firstName} {currentUser?.lastName}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            MCA Candidate ID: <span className="font-semibold text-slate-700">MCA2024-042</span> • Semester IV Capstone Placement
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigateTab('reports')}
            className="px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors"
          >
            Submit Report
          </button>
          <button
            onClick={() => onNavigateTab('applications')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <span>Explore Internships</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Active Placement</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2">
            {myPlacement ? 'Confirmed' : 'None'}
          </p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">
            {myPlacement ? `${myPlacement.organizationName}` : 'Browse openings'}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Applications</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2">
            {myApps.length}
          </p>
          <p className="text-3xs text-slate-500 font-medium mt-1">
            {myApps.filter((a) => a.status === 'PENDING').length} awaiting review
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Attendance Rate</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CalendarCheck2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2">
            {attendanceRate}%
          </p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">
            {presentCount} Days Recorded Present
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Reports Approved</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-extrabold text-slate-900 mt-2">
            {approvedReports} / {myReports.length}
          </p>
          <p className="text-3xs text-blue-600 font-semibold mt-1">
            Faculty verified
          </p>
        </div>
      </div>

      {/* Current Internship & Timeline */}
      {myPlacement && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">Current Assigned Internship</h2>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-3xs font-bold border border-emerald-200">
              Active Placement
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3 md:col-span-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">{myPlacement.positionTitle}</h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">{myPlacement.organizationName}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <div>
                  <span className="text-3xs text-slate-400 block font-medium">Supervisor</span>
                  <span className="font-semibold text-slate-800 flex items-center gap-1 mt-0.5">
                    <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                    {myPlacement.supervisorName}
                  </span>
                </div>
                <div>
                  <span className="text-3xs text-slate-400 block font-medium">Duration</span>
                  <span className="font-semibold text-slate-800 block mt-0.5">
                    Jan 2026 – Jun 2026
                  </span>
                </div>
                <div>
                  <span className="text-3xs text-slate-400 block font-medium">Progress</span>
                  <span className="font-bold text-blue-700 block mt-0.5">
                    {myPlacement.overallProgressPercentage}% Complete
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                  <span>Semester IV Capstone Completion</span>
                  <span>{myPlacement.overallProgressPercentage}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-blue-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${myPlacement.overallProgressPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="border-t md:border-t-0 md:border-l border-slate-100 md:pl-6 space-y-2.5 flex flex-col justify-center">
              <button
                onClick={() => onNavigateTab('progress')}
                className="w-full py-2 px-3 text-xs font-semibold text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors text-left flex items-center justify-between"
              >
                <span>Log Daily Work Progress</span>
                <Clock className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                onClick={() => onNavigateTab('attendance')}
                className="w-full py-2 px-3 text-xs font-semibold text-slate-700 hover:text-emerald-700 bg-slate-50 hover:bg-emerald-50 border border-slate-200 rounded-lg transition-colors text-left flex items-center justify-between"
              >
                <span>View Attendance Log</span>
                <CalendarCheck2 className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                onClick={() => onNavigateTab('evaluations')}
                className="w-full py-2 px-3 text-xs font-semibold text-slate-700 hover:text-amber-700 bg-slate-50 hover:bg-amber-50 border border-slate-200 rounded-lg transition-colors text-left flex items-center justify-between"
              >
                <span>Supervisor Midterm Evaluation</span>
                <Award className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Milestones & Recent Reports split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Milestone Milestones */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-900">Internship Milestones</h3>
            </div>
            <button
              onClick={() => onNavigateTab('progress')}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {milestones.slice(0, 4).map((ms) => (
              <div
                key={ms.id}
                className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5">
                  <div className={`mt-0.5 ${ms.completed ? 'text-emerald-600' : 'text-slate-300'}`}>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className={`text-xs font-semibold ${ms.completed ? 'text-slate-800 line-through' : 'text-slate-900'}`}>
                      {ms.title}
                    </p>
                    <p className="text-3xs text-slate-500 mt-0.5">{ms.description}</p>
                  </div>
                </div>
                <span className="text-3xs font-medium text-slate-400 whitespace-nowrap">
                  Due: {ms.dueDate}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-purple-600" />
              <h3 className="text-sm font-bold text-slate-900">Recent Progress Reports</h3>
            </div>
            <button
              onClick={() => onNavigateTab('reports')}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
            >
              View Reports
            </button>
          </div>

          <div className="space-y-3">
            {myReports.slice(0, 3).map((rep) => (
              <div
                key={rep.id}
                className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-900">{rep.title}</span>
                    <span
                      className={`text-3xs px-2 py-0.5 rounded-full font-bold uppercase ${
                        rep.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : rep.status === 'UNDER_REVIEW'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {rep.status.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-3xs text-slate-500 mt-1 line-clamp-1">{rep.summary}</p>
                  {rep.feedback && (
                    <p className="text-3xs text-slate-600 mt-1 italic bg-white p-1.5 rounded border border-slate-100">
                      Feedback: "{rep.feedback}"
                    </p>
                  )}
                </div>
                <span className="text-3xs font-medium text-slate-400 whitespace-nowrap">
                  {rep.submittedAt.slice(0, 10)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
