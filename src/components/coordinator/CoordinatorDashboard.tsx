import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Briefcase,
  FileText,
  Building2,
  CheckCircle2,
  Clock,
  UserCheck,
  TrendingUp,
} from 'lucide-react';

interface CoordinatorDashboardProps {
  onNavigateTab: (tab: string) => void;
}

export const CoordinatorDashboard: React.FC<CoordinatorDashboardProps> = ({ onNavigateTab }) => {
  const { currentUser } = useAuth();
  const { applications, positions, placements, reports, updateApplicationStatus } = useApp();

  const totalApps = applications.length;
  const approvedApps = applications.filter((a) => a.status === 'APPROVED').length;
  const partnerAcceptedApps = applications.filter((a) => a.status === 'PARTNER_ACCEPTED').length;
  const pendingReviewApps = applications.filter((a) => a.status === 'PENDING').length;

  const handleQuickApprove = (appId: string) => {
    updateApplicationStatus(appId, 'APPROVED', 'Approved by Academic Internship Coordinator.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-3xs font-bold border border-purple-200 uppercase tracking-wide mb-2">
            MCA Department Academic Coordination
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Coordinator Dashboard — {currentUser?.firstName} {currentUser?.lastName}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Faculty Liaison • Department of Computer Applications • Academic Year 2025–2026
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateTab('positions')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
          >
            Manage Openings
          </button>
          <button
            onClick={() => onNavigateTab('students')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5" />
            <span>Student Directory</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Total Internships</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{positions.length}</p>
          <p className="text-3xs text-blue-600 font-semibold mt-1">
            {positions.reduce((acc, p) => acc + p.availableSlots, 0)} slots available
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Student Applications</span>
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{totalApps}</p>
          <p className="text-3xs text-purple-600 font-semibold mt-1">
            {partnerAcceptedApps} ready for coordinator endorsement
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Confirmed Placements</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{placements.length}</p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">
            100% placed in verified partners
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Reports Monitored</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{reports.length}</p>
          <p className="text-3xs text-amber-600 font-semibold mt-1">
            Weekly and monthly logs
          </p>
        </div>
      </div>

      {/* Analytics & Placement Status Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Application Status Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Application Pipeline Distribution</span>
            </h3>
            <span className="text-3xs text-slate-500 font-mono">Real-time DB Sync</span>
          </div>

          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Final Approved Placements</span>
                <span className="font-bold text-emerald-600">
                  {approvedApps} ({Math.round((approvedApps / (totalApps || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full"
                  style={{ width: `${(approvedApps / (totalApps || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Partner Accepted (Awaiting Final Sanction)</span>
                <span className="font-bold text-purple-600">
                  {partnerAcceptedApps} ({Math.round((partnerAcceptedApps / (totalApps || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-purple-500 h-full rounded-full"
                  style={{ width: `${(partnerAcceptedApps / (totalApps || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Pending Partner Review</span>
                <span className="font-bold text-amber-600">
                  {pendingReviewApps} ({Math.round((pendingReviewApps / (totalApps || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full"
                  style={{ width: `${(pendingReviewApps / (totalApps || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Partner Organizations Capacity */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-purple-600" />
              <span>Partner Organization Allocation</span>
            </h3>
            <button
              onClick={() => onNavigateTab('organizations')}
              className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
            >
              Manage
            </button>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Apex Cloud Solutions', placed: 2, capacity: 5, tech: 'Enterprise Cloud' },
              { name: 'Nexus Analytics Corp', placed: 1, capacity: 4, tech: 'Data Platforms' },
              { name: 'FinVantage Tech', placed: 1, capacity: 3, tech: 'FinTech Ledger' },
            ].map((org) => (
              <div
                key={org.name}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900">{org.name}</p>
                  <p className="text-3xs text-slate-500">{org.tech}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-slate-800">
                    {org.placed} / {org.capacity} Interns
                  </span>
                  <div className="w-20 bg-slate-200 h-1.5 rounded-full mt-1 overflow-hidden">
                    <div
                      className="bg-blue-600 h-full"
                      style={{ width: `${(org.placed / org.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Applications Awaiting Coordinator Approval */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-500" />
            <span>Applications Queue Requiring Coordinator Action</span>
          </h2>
          <button
            onClick={() => onNavigateTab('applications')}
            className="text-xs text-blue-600 hover:text-blue-700 font-semibold"
          >
            View All Applications
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Position</th>
                <th className="px-6 py-3">Partner Organization</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.slice(0, 4).map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-bold text-slate-900">{app.studentName}</td>
                  <td className="px-6 py-4 text-slate-700">{app.positionTitle}</td>
                  <td className="px-6 py-4 text-slate-600">{app.organizationName}</td>
                  <td className="px-6 py-4 text-slate-500 font-mono text-3xs">{app.appliedDate}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-3xs font-bold px-2 py-0.5 rounded-full uppercase ${
                        app.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : app.status === 'PARTNER_ACCEPTED'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {app.status === 'PARTNER_ACCEPTED' ? (
                      <button
                        type="button"
                        onClick={() => handleQuickApprove(app.id)}
                        className="px-3 py-1 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-2xs"
                      >
                        Sanction Placement
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigateTab('applications')}
                        className="px-3 py-1 text-xs font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg"
                      >
                        Review
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
