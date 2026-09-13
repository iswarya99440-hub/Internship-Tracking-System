import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { ReportType, ReportItem } from '../../types';
import {
  FileText,
  Plus,
  CheckCircle2,
  Clock,
  Download,
  Upload,
  MessageSquare,
  X,
  Award,
} from 'lucide-react';

export const StudentReports: React.FC = () => {
  const { currentUser } = useAuth();
  const { reports, submitReport } = useApp();

  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [reportType, setReportType] = useState<ReportType>('WEEKLY');
  const [weekNum, setWeekNum] = useState<number>(34);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [fileName, setFileName] = useState('Weekly_Report_Week_34.pdf');
  const [selectedReport, setSelectedReport] = useState<ReportItem | null>(null);

  const myReports = reports.filter((r) => r.studentId === currentUser?.id);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    submitReport(
      reportType,
      title.trim(),
      summary.trim(),
      fileName.trim(),
      reportType === 'WEEKLY' ? weekNum : undefined
    );

    setTitle('');
    setSummary('');
    setShowSubmitModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Internship Progress Reports
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Submit weekly sprint logs and monthly progress reports for industrial supervisor and faculty coordinator reviews
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setTitle(`Week ${weekNum}: Full-Stack Module Integration & Unit Testing`);
            setShowSubmitModal(true);
          }}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Submit New Report</span>
        </button>
      </div>

      {/* Reports Listing Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Submitted Reports History</h2>
          <span className="text-xs text-slate-500">
            Total Submissions: {myReports.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Report Title & Type</th>
                <th className="px-6 py-3">Date Submitted</th>
                <th className="px-6 py-3">Attached Document</th>
                <th className="px-6 py-3">Supervisor Approval</th>
                <th className="px-6 py-3">Coordinator Approval</th>
                <th className="px-6 py-3">Overall Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myReports.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{rep.title}</div>
                    <span className="text-3xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded mt-1 inline-block">
                      {rep.type} {rep.weekNumber ? `(Week ${rep.weekNumber})` : ''}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-500 text-3xs">
                    {rep.submittedAt}
                  </td>
                  <td className="px-6 py-4 text-slate-700 font-mono text-3xs">
                    <div className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                      <span className="truncate max-w-[150px]">{rep.fileName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {rep.supervisorApproved ? (
                      <span className="inline-flex items-center gap-1 text-3xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Signed Off
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-3xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        <Clock className="w-3 h-3" /> Pending Review
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {rep.coordinatorApproved ? (
                      <span className="inline-flex items-center gap-1 text-3xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" /> Approved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-3xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        <Clock className="w-3 h-3" /> In Queue
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-3xs font-bold uppercase ${
                        rep.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : rep.status === 'FEEDBACK_AVAILABLE'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : rep.status === 'UNDER_REVIEW'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {rep.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedReport(rep)}
                      className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      Feedback & Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Feedback Modal */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-3xs font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {selectedReport.type}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {selectedReport.title}
                </h3>
                <p className="text-3xs text-slate-400 mt-0.5">
                  Submitted at: {selectedReport.submittedAt}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900 mb-1">Student Summary</h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                {selectedReport.summary}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>Supervisor / Coordinator Feedback</span>
              </h4>
              {selectedReport.feedback ? (
                <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-200 text-xs text-slate-800 leading-relaxed italic">
                  "{selectedReport.feedback}"
                </div>
              ) : (
                <div className="text-xs text-slate-500 italic p-3 rounded-lg bg-slate-50 border border-slate-100">
                  No written feedback remarks posted yet.
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-3xs text-slate-500 flex items-center gap-1">
                <FileText className="w-3 h-3 text-slate-400" />
                {selectedReport.fileName}
              </span>
              <button
                type="button"
                onClick={() => setSelectedReport(null)}
                className="px-4 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Report Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Submit Progress Report</h3>
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Report Type
                  </label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value as ReportType)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  >
                    <option value="WEEKLY">Weekly Sprint Report</option>
                    <option value="MONTHLY">Monthly Progress Report</option>
                    <option value="FINAL">Final Capstone Report</option>
                  </select>
                </div>

                {reportType === 'WEEKLY' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Week Number
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={52}
                      value={weekNum}
                      onChange={(e) => setWeekNum(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Report Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Week 34: API Gateways and Database Benchmarks"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Executive Summary & Work Executed
                </label>
                <textarea
                  rows={4}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Provide technical synopsis of achievements, PRs opened, and next week commitments..."
                  className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Attach Report File (PDF)
                </label>
                <div className="p-3 bg-slate-50 border border-dashed border-slate-300 rounded-lg flex items-center justify-between">
                  <span className="font-mono text-3xs text-slate-700">{fileName}</span>
                  <label className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">
                    <span>Browse File</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setFileName(e.target.files[0].name);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                >
                  Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
