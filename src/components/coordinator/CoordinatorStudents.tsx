import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { UserCheck, Search, ShieldAlert, CheckCircle2, X } from 'lucide-react';

export const CoordinatorStudents: React.FC = () => {
  const { allUsers, updateUserStatus } = useAuth();
  const { placements } = useApp();

  const [search, setSearch] = useState('');
  const [assigningStudent, setAssigningStudent] = useState<{ id: string; name: string } | null>(null);
  const [selectedSupervisor, setSelectedSupervisor] = useState('Dr. Rajesh Raman');
  const [assignSuccess, setAssignSuccess] = useState<string | null>(null);

  const students = allUsers.filter((u) => u.role === 'STUDENT');
  const supervisors = allUsers.filter((u) => u.role === 'SUPERVISOR');

  const filteredStudents = students.filter(
    (s) =>
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleAssignSupervisor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningStudent) return;
    setAssignSuccess(`Assigned ${selectedSupervisor} as academic guide for ${assigningStudent.name}.`);
    setTimeout(() => {
      setAssignSuccess(null);
      setAssigningStudent(null);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Student Candidate Directory
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Master of Computer Applications (MCA) Semester IV cohort enrollment & placement oversight
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search student name or email..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {assignSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{assignSuccess}</span>
        </div>
      )}

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">Student Name</th>
                <th className="px-6 py-3">Program & Batch</th>
                <th className="px-6 py-3">Assigned Company</th>
                <th className="px-6 py-3">Faculty Guide</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((st) => {
                const plc = placements.find((p) => p.studentId === st.id);
                return (
                  <tr key={st.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{st.firstName} {st.lastName}</div>
                      <div className="text-3xs text-slate-500 font-mono">{st.email}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      MCA (2024–2026)
                    </td>
                    <td className="px-6 py-4">
                      {plc ? (
                        <span className="font-semibold text-slate-900">{plc.organizationName}</span>
                      ) : (
                        <span className="text-slate-400 italic">Unplaced / Seeking</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-700 font-medium">
                      {plc ? plc.supervisorName : 'Pending Allocation'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-3xs font-bold px-2.5 py-0.5 rounded-full uppercase ${
                          st.status === 'ACTIVE'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {st.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() =>
                          setAssigningStudent({ id: st.id, name: `${st.firstName} ${st.lastName}` })
                        }
                        className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors inline-flex items-center gap-1"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        Assign Guide
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateUserStatus(st.id, st.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE')
                        }
                        className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 rounded-lg transition-colors"
                      >
                        {st.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Guide Modal */}
      {assigningStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Allocate Supervisor for {assigningStudent.name}
              </h3>
              <button
                type="button"
                onClick={() => setAssigningStudent(null)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAssignSupervisor} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Supervisor / Guide
                </label>
                <select
                  value={selectedSupervisor}
                  onChange={(e) => setSelectedSupervisor(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                >
                  <option value="Dr. Rajesh Raman">Dr. Rajesh Raman (Apex Cloud / Senior Liaison)</option>
                  <option value="Prof. S. Ranganathan">Prof. S. Ranganathan (Faculty Internal Guide)</option>
                  <option value="Dr. P. Mythili">Dr. P. Mythili (Assistant Professor, MCA)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAssigningStudent(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                >
                  Confirm Allocation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
