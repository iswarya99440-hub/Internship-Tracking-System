import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { InternshipPosition } from '../../types';
import {
  Briefcase,
  Plus,
  Building2,
  MapPin,
  Calendar,
  Trash2,
  Edit2,
  X,
  CheckCircle2,
} from 'lucide-react';

export const CoordinatorPositions: React.FC = () => {
  const { positions, addPosition } = useApp();

  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [organizationName, setOrganizationName] = useState('Apex Cloud Solutions');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Bangalore / Whitefield');
  const [type, setType] = useState<'Remote' | 'On-site' | 'Hybrid'>('Hybrid');
  const [stipend, setStipend] = useState('₹35,000 / month');
  const [capacity, setCapacity] = useState(5);
  const [skillsStr, setSkillsStr] = useState('React, TypeScript, Node.js, PostgreSQL');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const skills = skillsStr.split(',').map((s) => s.trim()).filter(Boolean);

    addPosition({
      organizationId: 'org_1',
      organizationName,
      title,
      description,
      requirements: [
        'Current MCA final year enrollment',
        'Strong computer science foundational skills',
      ],
      requiredSkills: skills,
      location,
      type,
      stipend,
      capacity,
      availableSlots: capacity,
      deadline: '2026-10-30',
      status: 'OPEN',
      department: 'Computer Applications',
    });

    setTitle('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Institutional Internship Catalog
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Authorize and manage verified industrial postings for MCA Semester IV capstone placements
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-2xs shadow-blue-500/20 transition-all flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Post New Opening</span>
        </button>
      </div>

      {/* Grid of Positions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {positions.map((pos) => (
          <div
            key={pos.id}
            className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-3xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                    {pos.type}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-2">{pos.title}</h3>
                  <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5 mt-0.5">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    {pos.organizationName}
                  </p>
                </div>
                <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {pos.stipend}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-3 line-clamp-3 leading-relaxed">
                {pos.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {pos.requiredSkills.map((sk) => (
                  <span key={sk} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-3xs font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-3xs text-slate-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-slate-400" />
                {pos.location}
              </span>
              <span className="font-semibold text-slate-700">
                Slots: {pos.availableSlots} / {pos.capacity} Open
              </span>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded border border-emerald-200 uppercase">
                {pos.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Position Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Post New Internship Opening</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Internship Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Full Stack Cloud Developer Intern"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Partner Organization
                  </label>
                  <select
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  >
                    <option value="Apex Cloud Solutions">Apex Cloud Solutions</option>
                    <option value="Nexus Analytics Corp">Nexus Analytics Corp</option>
                    <option value="FinVantage Tech">FinVantage Tech</option>
                    <option value="Quantum Systems India">Quantum Systems India</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Modality
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'Remote' | 'On-site' | 'Hybrid')}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  >
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Stipend
                  </label>
                  <input
                    type="text"
                    required
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Required Skills (comma separated)
                </label>
                <input
                  type="text"
                  required
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Role Description & Scope
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detailed requirements, expected stack, and capstone project alignment..."
                  className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
                />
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
                  Publish Opening
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
