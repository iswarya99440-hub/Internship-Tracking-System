import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { InternshipPosition } from '../../types';
import {
  Briefcase,
  Search,
  MapPin,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Send,
  Upload,
  X,
  FileText,
} from 'lucide-react';

export const StudentApplications: React.FC = () => {
  const { currentUser } = useAuth();
  const { positions, applications, applyForInternship } = useApp();

  const [activeTab, setActiveTab] = useState<'browse' | 'my_apps'>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');

  // Modals state
  const [selectedPosition, setSelectedPosition] = useState<InternshipPosition | null>(null);
  const [applyingPosition, setApplyingPosition] = useState<InternshipPosition | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [cvFileName, setCvFileName] = useState('Priya_Sharma_Resume_MCA.pdf');
  const [applySuccess, setApplySuccess] = useState(false);

  const myApplications = applications.filter((a) => a.studentId === currentUser?.id);

  const filteredPositions = positions.filter((pos) => {
    const matchesSearch =
      pos.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.organizationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pos.requiredSkills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = typeFilter === 'ALL' || pos.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyingPosition) return;

    const ok = applyForInternship(applyingPosition.id, coverLetter, cvFileName);
    if (ok) {
      setApplySuccess(true);
      setTimeout(() => {
        setApplySuccess(false);
        setApplyingPosition(null);
        setCoverLetter('');
        setActiveTab('my_apps');
      }, 1000);
    }
  };

  const isAlreadyApplied = (posId: string) => {
    return myApplications.some((a) => a.positionId === posId);
  };

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Internship Placement Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Browse accredited positions, submit applications, and track institutional approvals
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('browse')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'browse'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Available Positions ({positions.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('my_apps')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'my_apps'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>My Applications</span>
            <span className="px-1.5 py-0.2 bg-blue-100 text-blue-700 rounded-full text-3xs font-bold">
              {myApplications.length}
            </span>
          </button>
        </div>
      </div>

      {activeTab === 'browse' ? (
        <>
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role title, partner organization, or skills (e.g. React, Python)..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full sm:w-40 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:outline-hidden"
              >
                <option value="ALL">All Modalities</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          {/* Positions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPositions.map((pos) => {
              const applied = isAlreadyApplied(pos.id);
              return (
                <div
                  key={pos.id}
                  className="bg-white rounded-xl p-5 border border-slate-200 hover:border-blue-300 shadow-2xs transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-3xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                          {pos.type}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-2">
                          {pos.title}
                        </h3>
                        <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5 mt-0.5">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          {pos.organizationName}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                        {pos.stipend}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                      {pos.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pos.requiredSkills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-3xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-3xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {pos.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        Duration: 6 Months
                      </span>
                      <span>
                        Capacity: {pos.availableSlots}/{pos.capacity} slots
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPosition(pos)}
                      className="flex-1 py-2 px-3 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors"
                    >
                      View Details
                    </button>
                    {applied ? (
                      <span className="flex-1 py-2 px-3 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg text-center flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Applied
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setApplyingPosition(pos);
                          setCoverLetter(
                            `Respected Hiring Committee,\n\nI am applying for the ${pos.title} opening at ${pos.organizationName}. As a final year MCA student proficient in ${pos.requiredSkills.slice(0, 3).join(', ')}, I am keen to fulfill my Semester IV capstone project through this role.`
                          );
                        }}
                        className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5"
                      >
                        <span>Apply Now</span>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* My Applications Tab */
        <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Application Tracking Log</h2>
            <span className="text-xs text-slate-500">
              Total Applications: {myApplications.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase text-3xs font-semibold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">Internship Role</th>
                  <th className="px-6 py-3">Partner Organization</th>
                  <th className="px-6 py-3">Applied Date</th>
                  <th className="px-6 py-3">Attached CV</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Review Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {myApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/60">
                    <td className="px-6 py-4 font-semibold text-slate-900">
                      {app.positionTitle}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{app.organizationName}</td>
                    <td className="px-6 py-4 text-slate-500 font-mono text-3xs">
                      {app.appliedDate}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-mono text-3xs flex items-center gap-1.5 mt-2">
                      <FileText className="w-3.5 h-3.5 text-blue-600" />
                      {app.cvFileName}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-3xs font-bold uppercase ${
                          app.status === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : app.status === 'PARTNER_ACCEPTED'
                            ? 'bg-purple-50 text-purple-700 border border-purple-200'
                            : app.status === 'REJECTED'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {app.status === 'APPROVED' && <CheckCircle2 className="w-3 h-3" />}
                        {app.status === 'PENDING' && <Clock className="w-3 h-3" />}
                        {app.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 max-w-xs truncate">
                      {app.reviewNotes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Position Details Modal */}
      {selectedPosition && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-3xs font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {selectedPosition.type}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1.5">
                  {selectedPosition.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  {selectedPosition.organizationName} • {selectedPosition.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPosition(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div>
                <h4 className="font-bold text-slate-900 text-xs mb-1">Description</h4>
                <p className="leading-relaxed">{selectedPosition.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs mb-1">Requirements</h4>
                <ul className="list-disc pl-4 space-y-1">
                  {selectedPosition.requirements.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 text-xs mb-1">Required Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPosition.requiredSkills.map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-slate-100 text-slate-800 rounded text-3xs font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedPosition(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Close
              </button>
              {!isAlreadyApplied(selectedPosition.id) && (
                <button
                  type="button"
                  onClick={() => {
                    setApplyingPosition(selectedPosition);
                    setSelectedPosition(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
                >
                  Proceed to Apply
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Apply Form Modal */}
      {applyingPosition && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Apply for {applyingPosition.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {applyingPosition.organizationName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setApplyingPosition(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {applySuccess ? (
              <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 text-center text-xs font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Application submitted successfully! Redirecting...</span>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Cover Letter
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Curriculum Vitae (PDF)
                  </label>
                  <div className="p-3 bg-slate-50 border border-dashed border-slate-300 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <Upload className="w-4 h-4 text-blue-600" />
                      <span className="font-mono text-3xs font-semibold">{cvFileName}</span>
                    </div>
                    <label className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer">
                      <span>Change File</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setCvFileName(e.target.files[0].name);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setApplyingPosition(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm"
                  >
                    Submit Application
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
