import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  CalendarCheck2,
  CheckCircle2,
  AlertTriangle,
  Clock,
  XCircle,
  ShieldCheck,
} from 'lucide-react';

export const StudentAttendance: React.FC = () => {
  const { currentUser } = useAuth();
  const { attendance } = useApp();

  const myRecords = attendance.filter((a) => a.studentId === currentUser?.id);

  const presentCount = myRecords.filter((r) => r.status === 'PRESENT').length;
  const lateCount = myRecords.filter((r) => r.status === 'LATE').length;
  const absentCount = myRecords.filter((r) => r.status === 'ABSENT').length;
  const excusedCount = myRecords.filter((r) => r.status === 'EXCUSED').length;

  const totalLogged = myRecords.length || 1;
  const attendanceRate = Math.round(((presentCount + lateCount * 0.8) / totalLogged) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Attendance & Shift Verification
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Industrial supervisor verified logs required for institutional viva endorsement
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Requirement: 85% Minimum for Academic Credit</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Overall Rate</span>
          <p className="text-2xl font-black text-blue-600 mt-1">{attendanceRate}%</p>
          <span className="text-3xs text-emerald-600 font-semibold">Eligible for Exam</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Present</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{presentCount}</p>
          <span className="text-3xs text-slate-500">Days On Duty</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Late Arrivals</span>
          <p className="text-2xl font-bold text-amber-600 mt-1">{lateCount}</p>
          <span className="text-3xs text-slate-500">Documented</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Excused Leave</span>
          <p className="text-2xl font-bold text-purple-600 mt-1">{excusedCount}</p>
          <span className="text-3xs text-slate-500">Approved</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-3xs font-bold text-slate-400 uppercase tracking-wider">Unexcused Absent</span>
          <p className="text-2xl font-bold text-red-600 mt-1">{absentCount}</p>
          <span className="text-3xs text-slate-500">Zero tolerance</span>
        </div>
      </div>

      {/* Attendance History Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <CalendarCheck2 className="w-4 h-4 text-blue-600" />
            <span>Attendance Log Record</span>
          </h2>
          <span className="text-xs text-slate-500">
            {myRecords.length} recorded entries
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Verification Timestamp</th>
                <th className="px-6 py-3">Supervisor Notes & Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myRecords.map((rec) => {
                let badgeStyle = 'bg-slate-100 text-slate-700';
                let Icon = Clock;
                if (rec.status === 'PRESENT') {
                  badgeStyle = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
                  Icon = CheckCircle2;
                } else if (rec.status === 'LATE') {
                  badgeStyle = 'bg-amber-50 text-amber-700 border border-amber-200';
                  Icon = AlertTriangle;
                } else if (rec.status === 'ABSENT') {
                  badgeStyle = 'bg-red-50 text-red-700 border border-red-200';
                  Icon = XCircle;
                }

                return (
                  <tr key={rec.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 font-mono font-semibold text-slate-900">
                      {rec.date}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-3xs font-bold uppercase ${badgeStyle}`}>
                        <Icon className="w-3 h-3" />
                        {rec.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-3xs">
                      {rec.createdAt}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {rec.notes || 'Normal full workday logged.'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
