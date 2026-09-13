import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { AttendanceStatus } from '../../types';
import {
  Users,
  CalendarCheck2,
  FileCheck,
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  MessageSquare,
  Building2,
  ChevronRight,
} from 'lucide-react';

interface SupervisorDashboardProps {
  onNavigateTab: (tab: string) => void;
  onOpenEvaluationModal: (studentId: string) => void;
}

export const SupervisorDashboard: React.FC<SupervisorDashboardProps> = ({
  onNavigateTab,
  onOpenEvaluationModal,
}) => {
  const { currentUser } = useAuth();
  const { placements, attendance, reports, markAttendance, reviewReport } = useApp();

  const [selectedStudentForAtt, setSelectedStudentForAtt] = useState('u_student_1');
  const [attDate, setAttDate] = useState('2026-09-13');
  const [attStatus, setAttStatus] = useState<AttendanceStatus>('PRESENT');
  const [attNotes, setAttNotes] = useState('');
  const [attFeedback, setAttFeedback] = useState<string | null>(null);

  // Review report inline feedback modal
  const [reviewingReportId, setReviewingReportId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('Approved. High quality deliverable.');

  const myPlacements = placements.filter(
    (p) => p.supervisorId === currentUser?.id || currentUser?.role === 'SUPERVISOR'
  );

  const pendingReports = reports.filter((r) => !r.supervisorApproved);

  const handleMarkAttendance = (e: React.FormEvent) => {
    e.preventDefault();
    markAttendance(selectedStudentForAtt, attDate, attStatus, attNotes);
    setAttFeedback('Attendance marked and logged successfully.');
    setAttNotes('');
    setTimeout(() => setAttFeedback(null), 2500);
  };

  const handleApproveReport = (repId: string) => {
    reviewReport(repId, true, feedbackText, 'SUPERVISOR');
    setReviewingReportId(null);
  };

  const handleRejectReport = (repId: string) => {
    reviewReport(repId, false, feedbackText, 'SUPERVISOR');
    setReviewingReportId(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-3xs font-bold border border-emerald-200 uppercase tracking-wide mb-2">
            Industrial Supervision Workspace
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Supervisor Portal — {currentUser?.firstName} {currentUser?.lastName}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            <span>Apex Cloud Solutions • Enterprise Engineering Liaison</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateTab('attendance')}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
          >
            Full Attendance Sheet
          </button>
          <button
            onClick={() => onNavigateTab('reports')}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <span>Review Reports ({pendingReports.length})</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Assigned Interns</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{myPlacements.length}</p>
          <p className="text-3xs text-blue-600 font-semibold mt-1">Active Capstone Mentees</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Pending Reports</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-2">{pendingReports.length}</p>
          <p className="text-3xs text-amber-600 font-semibold mt-1">Requires Supervisor Review</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Average Attendance</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">95.8%</p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">Compliant with College Rules</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-xs font-semibold text-slate-500">Evaluations Due</span>
          <p className="text-2xl font-extrabold text-purple-600 mt-2">1</p>
          <p className="text-3xs text-purple-600 font-semibold mt-1">Midterm Assessment Window</p>
        </div>
      </div>

      {/* Assigned Interns Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" />
            <span>Assigned MCA Interns (Supervised by You)</span>
          </h2>
          <span className="text-xs text-slate-500">{myPlacements.length} Candidates</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Student Candidate</th>
                <th className="px-6 py-3">Assigned Role</th>
                <th className="px-6 py-3">Duration</th>
                <th className="px-6 py-3">Progress</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Supervisor Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myPlacements.map((plc) => (
                <tr key={plc.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-900 block">{plc.studentName}</span>
                    <span className="text-3xs text-slate-400 font-mono">MCA 2024–2026</span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700">{plc.positionTitle}</td>
                  <td className="px-6 py-4 text-slate-500 text-3xs">
                    {plc.startDate} to {plc.endDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-blue-600 h-full rounded-full"
                          style={{ width: `${plc.overallProgressPercentage}%` }}
                        />
                      </div>
                      <span className="font-bold text-3xs text-slate-800">
                        {plc.overallProgressPercentage}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-0.5 rounded-full text-3xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {plc.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-1.5">
                    <button
                      type="button"
                      onClick={() => onOpenEvaluationModal(plc.studentId)}
                      className="px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors inline-flex items-center gap-1"
                    >
                      <Award className="w-3.5 h-3.5" />
                      Evaluate
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedStudentForAtt(plc.studentId);
                        setAttDate(new Date().toISOString().slice(0, 10));
                      }}
                      className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors inline-flex items-center gap-1"
                    >
                      <CalendarCheck2 className="w-3.5 h-3.5" />
                      Attendance
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Split section: Daily Attendance Logger & Pending Reports Review */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Attendance Form */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CalendarCheck2 className="w-4 h-4 text-blue-600" />
              <span>Mark Student Attendance</span>
            </h3>
            <span className="text-3xs text-slate-500 font-mono">Today: {attDate}</span>
          </div>

          {attFeedback && (
            <div className="mb-3 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{attFeedback}</span>
            </div>
          )}

          <form onSubmit={handleMarkAttendance} className="space-y-3">
            <div>
              <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                Select Student
              </label>
              <select
                value={selectedStudentForAtt}
                onChange={(e) => setSelectedStudentForAtt(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
              >
                {myPlacements.map((p) => (
                  <option key={p.studentId} value={p.studentId}>
                    {p.studentName} ({p.positionTitle})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                  Shift Date
                </label>
                <input
                  type="date"
                  required
                  value={attDate}
                  onChange={(e) => setAttDate(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                  Attendance Status
                </label>
                <select
                  value={attStatus}
                  onChange={(e) => setAttStatus(e.target.value as AttendanceStatus)}
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                >
                  <option value="PRESENT">Present (Full Day)</option>
                  <option value="LATE">Late Arrival</option>
                  <option value="EXCUSED">Excused Academic Leave</option>
                  <option value="ABSENT">Absent (Unexcused)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                Supervisor Remark / Verification Note
              </label>
              <input
                type="text"
                value={attNotes}
                onChange={(e) => setAttNotes(e.target.value)}
                placeholder="e.g. Completed scheduled sprint tasks on time."
                className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              <span>Verify & Save Attendance</span>
              <CheckCircle2 className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Pending Reports Reviews */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-purple-600" />
              <span>Pending Student Reports ({pendingReports.length})</span>
            </h3>
            <button
              onClick={() => onNavigateTab('reports')}
              className="text-3xs font-semibold text-blue-600 hover:text-blue-700"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {pendingReports.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-1.5" />
                <span>All submitted reports have been reviewed!</span>
              </div>
            ) : (
              pendingReports.map((r) => (
                <div key={r.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-bold text-xs text-slate-900">{r.title}</span>
                      <p className="text-3xs text-slate-500">
                        Submitted by: <strong className="text-slate-700">{r.studentName}</strong> • {r.submittedAt}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 text-3xs font-bold uppercase">
                      {r.type}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-normal line-clamp-2">
                    {r.summary}
                  </p>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReviewingReportId(r.id)}
                      className="px-3 py-1 text-xs font-semibold text-blue-600 hover:bg-blue-50 border border-blue-200 rounded-lg"
                    >
                      Review & Feedback
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {reviewingReportId && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Review Report & Issue Supervisor Feedback
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Written Feedback / Technical Comments
              </label>
              <textarea
                rows={4}
                required
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Enter feedback for student..."
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReviewingReportId(null)}
                className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleRejectReport(reviewingReportId)}
                className="px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 border border-red-200 rounded-lg"
              >
                Request Revision
              </button>
              <button
                type="button"
                onClick={() => handleApproveReport(reviewingReportId)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
              >
                Sign Off & Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
