import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  Clock,
  Calendar,
  CheckCircle2,
  Plus,
  Circle,
  Award,
} from 'lucide-react';

export const StudentProgress: React.FC = () => {
  const { currentUser: _currentUser } = useAuth();
  const { milestones, progressLogs, logProgress, toggleMilestone } = useApp();

  const [hours, setHours] = useState(8);
  const [summary, setSummary] = useState('');
  const [showLogModal, setShowLogModal] = useState(false);

  const completedMilestones = milestones.filter((m) => m.completed).length;
  const progressPercent = Math.round((completedMilestones / milestones.length) * 100);
  const totalHours = progressLogs.reduce((acc, curr) => acc + curr.hoursCompleted, 0) + 720; // 720 base + dynamic

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;
    logProgress(hours, summary.trim());
    setSummary('');
    setShowLogModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Stats */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Internship Progress & Milestones
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track Semester IV capstone deliverables, sprint milestones, and log completed technical hours
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowLogModal(true)}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Log Daily Progress</span>
        </button>
      </div>

      {/* Progress Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Overall Milestone Progress</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{progressPercent}%</p>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3">
            <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
          </div>
          <p className="text-3xs text-slate-500 mt-2 font-medium">
            {completedMilestones} of {milestones.length} Phases Signed Off
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Accumulated Industry Hours</span>
            <Clock className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{totalHours} hrs</p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">
            Requirement: 800 hours for MCA Degree
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Project Defense Target</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">October 2026</p>
          <p className="text-3xs text-purple-600 font-semibold mt-1">
            Final Project Presentation & Viva Voce
          </p>
        </div>
      </div>

      {/* Milestones Timeline */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Academic & Industry Milestone Road Map
        </h2>

        <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-200">
          {milestones.map((m) => (
            <div key={m.id} className="relative flex items-start gap-4 pl-1">
              <button
                type="button"
                onClick={() => toggleMilestone(m.id)}
                className={`z-10 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
                  m.completed
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-slate-300 text-transparent hover:border-blue-400'
                }`}
                title="Toggle milestone status"
              >
                {m.completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-3 h-3" />}
              </button>

              <div className={`flex-1 p-4 rounded-xl border ${m.completed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200'}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h3 className={`text-xs font-bold ${m.completed ? 'text-slate-700 line-through' : 'text-slate-900'}`}>
                    {m.title}
                  </h3>
                  <div className="flex items-center gap-2 text-3xs text-slate-500">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>Target Due: {m.dueDate}</span>
                    {m.completedAt && (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        Completed on {m.completedAt}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Progress Logs */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Recent Daily Work Log Submissions
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Hours</th>
                <th className="px-4 py-3">Summary of Work Executed</th>
                <th className="px-4 py-3">Supervisor Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {progressLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-mono text-slate-500">{log.date}</td>
                  <td className="px-4 py-3 font-bold text-slate-900">{log.hoursCompleted} hrs</td>
                  <td className="px-4 py-3 text-slate-700 max-w-md">{log.summary}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-3xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 uppercase">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Work Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-slate-900">Log Daily Work Progress</h3>
            <form onSubmit={handleLogSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Hours Completed Today
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  required
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Task Summary & Technical Deliverables
                </label>
                <textarea
                  rows={4}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe the modules developed, bugs addressed, or tests completed..."
                  className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-hidden"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                >
                  Save Log Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
