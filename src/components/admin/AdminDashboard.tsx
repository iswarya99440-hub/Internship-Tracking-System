import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { UserRole, User } from '../../types';
import {
  ShieldCheck,
  Users,
  Award,
  Building2,
  TrendingUp,
  Download,
  Plus,
  CheckCircle2,
  XCircle,
  FileSpreadsheet,
  X,
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { currentUser, allUsers, updateUserStatus } = useAuth();
  const { placements, positions, reports, evaluations } = useApp();

  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  // New user state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('STUDENT');
  const [createdFeedback, setCreatedFeedback] = useState<string | null>(null);

  const filteredUsers = allUsers.filter((u) => {
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchesSearch =
      `${u.firstName} ${u.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchesRole && matchesSearch;
  });

  const handleExportRoster = () => {
    setDownloadNote('Academic Accreditation & Placement Compliance Report (PDF) exported.');
    setTimeout(() => setDownloadNote(null), 3000);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setCreatedFeedback(`User account for ${newFirstName} ${newLastName} (${newRole}) provisioned.`);
    setTimeout(() => {
      setCreatedFeedback(null);
      setShowAddModal(false);
      setNewEmail('');
      setNewFirstName('');
      setNewLastName('');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-3xs font-bold uppercase tracking-wider mb-2">
            Institutional Governance & Accreditation
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Department Head (HOD) Administration Center
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Head of Department: {currentUser?.firstName} {currentUser?.lastName} • Department of Computer Applications
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportRoster}
            className="px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export NBA / NAAC Audit Log</span>
          </button>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Provision User</span>
          </button>
        </div>
      </div>

      {downloadNote && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{downloadNote}</span>
        </div>
      )}

      {/* High-Level Institutional KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Cohort Placement Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">94.2%</p>
          <p className="text-3xs text-emerald-600 font-semibold mt-1">
            Exceeds NBA target threshold (80%)
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Industry Partner MOUs</span>
            <Building2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">8 Companies</p>
          <p className="text-3xs text-blue-600 font-semibold mt-1">Tier-1 Technology Corporates</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Completed Assessments</span>
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">{evaluations.length}</p>
          <p className="text-3xs text-purple-600 font-semibold mt-1">Average Grade: 92%</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Logged Industry Hours</span>
            <ShieldCheck className="w-4 h-4 text-slate-700" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 mt-2">1,520 hrs</p>
          <p className="text-3xs text-slate-500 font-semibold mt-1">Verified with biometric logs</p>
        </div>
      </div>

      {/* User Management Module */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 sm:px-6 sm:py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span>Institutional User Directory & Permissions</span>
            </h2>
            <p className="text-3xs text-slate-500">
              Manage credentials, assigned roles, and active institutional access privileges
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="ALL">All Roles ({allUsers.length})</option>
              <option value="STUDENT">Students</option>
              <option value="SUPERVISOR">Industry Supervisors</option>
              <option value="COORDINATOR">Faculty Coordinators</option>
              <option value="PARTNER_ORG">Partner Organizations</option>
              <option value="ADMIN_HOD">Admin / HOD</option>
            </select>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user..."
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 w-36 sm:w-48"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Role & Access</th>
                <th className="px-6 py-3">Department / Org</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Administrative Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-900">{u.firstName} {u.lastName}</div>
                    <div className="text-3xs text-slate-400 font-mono">{u.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-3xs font-bold px-2.5 py-0.5 rounded-full uppercase ${
                        u.role === 'ADMIN_HOD'
                          ? 'bg-slate-900 text-white'
                          : u.role === 'COORDINATOR'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : u.role === 'SUPERVISOR'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : u.role === 'PARTNER_ORG'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {u.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {u.organization || u.department || 'Department of Computer Applications'}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`text-3xs font-bold px-2 py-0.5 rounded-full uppercase ${
                        u.status === 'ACTIVE'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        updateUserStatus(u.id, u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE')
                      }
                      className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors ${
                        u.status === 'ACTIVE'
                          ? 'text-red-600 hover:bg-red-50 border border-red-200'
                          : 'text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
                      }`}
                    >
                      {u.status === 'ACTIVE' ? 'Suspend Access' : 'Restore Access'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Provision User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Provision New Department User Account
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {createdFeedback ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{createdFeedback}</span>
              </div>
            ) : (
              <form onSubmit={handleCreateUser} className="space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                      First Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newFirstName}
                      onChange={(e) => setNewFirstName(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newLastName}
                      onChange={(e) => setNewLastName(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                    Institutional Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                    Assign Institutional Role
                  </label>
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as UserRole)}
                    className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  >
                    <option value="STUDENT">Student (MCA Cohort)</option>
                    <option value="SUPERVISOR">Industry Supervisor</option>
                    <option value="COORDINATOR">Faculty Coordinator</option>
                    <option value="PARTNER_ORG">Partner Organization Contact</option>
                    <option value="ADMIN_HOD">Admin / Head of Department</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                  >
                    Create Account
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
