import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Application } from '../../types';
import {
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  Briefcase,
  MapPin,
  Calendar,
  X,
  Clock,
} from 'lucide-react';

export const PartnerDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { applications, positions, placements, updateApplicationStatus } = useApp();

  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [partnerNote, setPartnerNote] = useState('Accepted for technical interview & onboarding.');
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Applications relevant to this organization (or all in demo)
  const myApps = applications.filter(
    (a) => a.organizationName.includes('Apex') || currentUser?.role === 'PARTNER_ORG'
  );

  const myPlacements = placements.filter(
    (p) => p.organizationName.includes('Apex') || currentUser?.role === 'PARTNER_ORG'
  );

  const handleStatusChange = (appId: string, status: Application['status']) => {
    updateApplicationStatus(appId, status, partnerNote);
    setActionSuccess(`Application marked as ${status}.`);
    setSelectedApp(null);
    setTimeout(() => setActionSuccess(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-3xs font-bold border border-blue-200 uppercase tracking-wide mb-2">
            Industry Partner Talent Suite
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Apex Cloud Solutions — Talent & Internship Management
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Partner Organization Representative: {currentUser?.firstName} {currentUser?.lastName}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 text-xs font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>MOU Valid: 2024–2028</span>
          </span>
        </div>
      </div>

      {actionSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Candidate Inquiries</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{myApps.length}</p>
          <p className="text-3xs text-blue-600 font-semibold mt-1">MCA Applicants</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Active Stationed Interns</span>
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{myPlacements.length}</p>
          <p className="text-3xs text-purple-600 font-semibold mt-1">On payroll / stipend</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Company Positions Open</span>
            <Briefcase className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">2</p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">Active Capstone Postings</p>
        </div>
      </div>

      {/* Candidate Applications Review */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Incoming Student Applications</h2>
          <span className="text-xs text-slate-500">{myApps.length} Candidates</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Applicant Name</th>
                <th className="px-6 py-3">Target Role</th>
                <th className="px-6 py-3">Applied Date</th>
                <th className="px-6 py-3">Resume</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Partner Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myApps.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900 block">{app.studentName}</span>
                    <span className="text-3xs text-slate-400 font-mono">{app.studentEmail}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{app.positionTitle}</td>
                  <td className="px-6 py-4 font-mono text-slate-500 text-3xs">{app.appliedDate}</td>
                  <td className="px-6 py-4 text-slate-600 text-3xs">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                      {app.cvFileName}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-3xs font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        app.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : app.status === 'PARTNER_ACCEPTED'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : app.status === 'REJECTED'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {app.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedApp(app)}
                      className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      View Profile
                    </button>
                    {app.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(app.id, 'PARTNER_ACCEPTED')}
                          className="px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors"
                        >
                          Accept Candidate
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStatusChange(app.id, 'REJECTED')}
                          className="px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-lg transition-colors"
                        >
                          Decline
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Applicant Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedApp.studentName} — Application
                </h3>
                <p className="text-xs text-slate-500">
                  Applied for {selectedApp.positionTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900 mb-1">Applicant Statement / Cover Letter</h4>
              <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                {selectedApp.coverLetter}
              </div>
            </div>

            <div>
              <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                Partner Organization Remarks
              </label>
              <input
                type="text"
                value={partnerNote}
                onChange={(e) => setPartnerNote(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Close
              </button>
              {selectedApp.status !== 'PARTNER_ACCEPTED' && selectedApp.status !== 'APPROVED' && (
                <button
                  type="button"
                  onClick={() => handleStatusChange(selectedApp.id, 'PARTNER_ACCEPTED')}
                  className="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm"
                >
                  Accept Candidate for Onboarding
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
