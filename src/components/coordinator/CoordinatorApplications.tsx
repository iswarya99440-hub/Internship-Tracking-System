import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Application } from '../../types';
import {
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Building2,
  User,
  AlertCircle,
  X,
} from 'lucide-react';

export const CoordinatorApplications: React.FC = () => {
  const { applications, updateApplicationStatus } = useApp();

  const [confirmModal, setConfirmModal] = useState<{
    app: Application;
    action: 'APPROVE' | 'REJECT';
  } | null>(null);

  const [viewApp, setViewApp] = useState<Application | null>(null);
  const [reviewNote, setReviewNote] = useState('Endorsed for Semester IV institutional capstone.');

  const handleConfirmAction = () => {
    if (!confirmModal) return;
    const { app, action } = confirmModal;
    const newStatus = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
    updateApplicationStatus(app.id, newStatus, reviewNote);
    setConfirmModal(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Applications Governance & Approval Board
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Review partner-accepted applications and issue formal coordinator institutional sanction
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-semibold border border-blue-200">
            Total Pipeline: {applications.length} Applications
          </span>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Student Candidate</th>
                <th className="px-6 py-3">Internship Role</th>
                <th className="px-6 py-3">Organization</th>
                <th className="px-6 py-3">Submission Date</th>
                <th className="px-6 py-3">Application Status</th>
                <th className="px-6 py-3 text-right">Approval Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{app.studentName}</div>
                    <div className="text-3xs text-slate-500">{app.studentEmail}</div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{app.positionTitle}</td>
                  <td className="px-6 py-4 text-slate-600 flex items-center gap-1.5 mt-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    {app.organizationName}
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-500 text-3xs">{app.appliedDate}</td>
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
                      onClick={() => setViewApp(app)}
                      className="px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-slate-950 bg-slate-100 rounded-lg transition-colors"
                    >
                      View Cover Letter
                    </button>
                    {app.status !== 'APPROVED' && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewNote('Approved by MCA Academic Internship Board.');
                          setConfirmModal({ app, action: 'APPROVE' });
                        }}
                        className="px-2.5 py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors"
                      >
                        Approve
                      </button>
                    )}
                    {app.status !== 'REJECTED' && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewNote('Rejected: Prerequisites not fulfilled.');
                          setConfirmModal({ app, action: 'REJECT' });
                        }}
                        className="px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-lg transition-colors"
                      >
                        Reject
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  confirmModal.action === 'APPROVE'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {confirmModal.action === 'APPROVE' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <XCircle className="w-6 h-6" />
                )}
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {confirmModal.action === 'APPROVE'
                    ? 'Sanction Internship Placement'
                    : 'Reject Application'}
                </h3>
                <p className="text-xs text-slate-500">
                  Candidate: {confirmModal.app.studentName}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to {confirmModal.action.toLowerCase()} the application for{' '}
              <strong>{confirmModal.app.positionTitle}</strong> at{' '}
              <strong>{confirmModal.app.organizationName}</strong>?
            </p>

            <div>
              <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                Official Institutional Remark
              </label>
              <input
                type="text"
                value={reviewNote}
                onChange={(e) => setReviewNote(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className={`px-5 py-2 text-xs font-semibold text-white rounded-lg shadow-sm ${
                  confirmModal.action === 'APPROVE'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-red-600 hover:bg-red-700'
                }`}
              >
                Confirm {confirmModal.action}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  {viewApp.studentName} — Application Details
                </h3>
                <p className="text-xs text-slate-500">
                  {viewApp.positionTitle} • {viewApp.organizationName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setViewApp(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900 mb-1">Applicant Cover Letter</h4>
              <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100 whitespace-pre-wrap">
                {viewApp.coverLetter}
              </p>
            </div>

            <div className="flex items-center justify-between text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="font-mono text-3xs font-semibold">{viewApp.cvFileName}</span>
              </div>
              <span className="text-3xs text-emerald-600 font-bold">Verified PDF</span>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setViewApp(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
