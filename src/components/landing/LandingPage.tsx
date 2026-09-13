import React from 'react';
import {
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  CalendarCheck2,
  TrendingUp,
  FileCheck,
  ShieldCheck,
  Award,
  ChevronRight,
} from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  onSelectRoleDemo?: (role: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onLoginClick,
  onRegisterClick,
  onSelectRoleDemo,
}) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      {/* 1. Hero Navigation */}
      <nav className="border-b border-slate-100 sticky top-0 bg-white/90 backdrop-blur-md z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                Internship Tracking System
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition-colors">How It Works</a>
            <a href="#modules" className="hover:text-blue-600 transition-colors">Modules</a>
            <a href="#portals" className="hover:text-blue-600 transition-colors">Portals</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onLoginClick}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={onRegisterClick}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-600/20 transition-all flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-linear-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Academic & Industry Collaboration Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-tight">
                Manage Internships. <br />
                <span className="text-blue-600">Track Progress.</span> <br />
                Build Careers.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                The Internship Tracking System is a comprehensive online internship placement and tracking platform that connects students, academic coordinators, industrial supervisors, and partner organizations seamlessly in one unified system.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onRegisterClick}
                  className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md shadow-blue-500/20 transition-all flex items-center gap-2"
                >
                  <span>Student Registration</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onLoginClick}
                  className="px-6 py-3 text-sm font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl shadow-xs transition-all"
                >
                  Sign In to Portal
                </button>
              </div>

              {/* Fast Login Shortcuts for Evaluation Viva */}
              <div className="pt-4 border-t border-slate-200/80">
                <p className="text-xs font-medium text-slate-500 mb-2.5">
                  Direct Portal Sign-In (Select persona for project evaluation):
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { role: 'STUDENT', label: 'Student', desc: 'Priya Sharma' },
                    { role: 'SUPERVISOR', label: 'Supervisor', desc: 'Dr. Rajesh Raman' },
                    { role: 'COORDINATOR', label: 'Coordinator', desc: 'Prof. Meenakshi' },
                    { role: 'PARTNER', label: 'Partner Org', desc: 'Apex Cloud' },
                    { role: 'ADMIN', label: 'Admin (HOD)', desc: 'Dr. Venkataraman' },
                  ].map((p) => (
                    <button
                      key={p.role}
                      type="button"
                      onClick={() => onSelectRoleDemo && onSelectRoleDemo(p.role)}
                      className="px-3 py-1.5 text-xs font-medium bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 rounded-lg shadow-2xs transition-all flex items-center gap-1.5"
                    >
                      <span className="font-semibold">{p.label}:</span>
                      <span className="text-slate-500">{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Preview Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-5 shadow-xl border border-slate-200 relative">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-3xs font-mono text-slate-400 font-medium">
                    portal.internshiptracking.edu
                  </span>
                </div>

                {/* Dashboard mock snapshot */}
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between bg-blue-50/60 p-3 rounded-xl border border-blue-100">
                    <div>
                      <p className="text-3xs uppercase font-bold text-blue-600 tracking-wider">Active Internship</p>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">Full-Stack Software Development</p>
                      <p className="text-xs text-slate-500">Apex Cloud Solutions</p>
                    </div>
                    <span className="text-xs font-bold text-blue-700 bg-white px-2.5 py-1 rounded-md shadow-2xs border border-blue-200">
                      68% Complete
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <p className="text-3xs text-slate-500 font-medium">Attendance Rate</p>
                      <p className="text-lg font-bold text-slate-900 mt-1">96.4%</p>
                      <p className="text-3xs text-emerald-600 font-semibold mt-0.5">27 of 28 Days Present</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <p className="text-3xs text-slate-500 font-medium">Reports Submitted</p>
                      <p className="text-lg font-bold text-slate-900 mt-1">33 / 34</p>
                      <p className="text-3xs text-blue-600 font-semibold mt-0.5">All Approved by HOD</p>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                    <p className="text-xs font-semibold text-slate-800 mb-2">Milestone Timeline</p>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full" style={{ width: '68%' }} />
                    </div>
                    <div className="flex justify-between text-3xs text-slate-500 mt-1.5 font-medium">
                      <span>Onboarding</span>
                      <span>Midterm (94%)</span>
                      <span className="text-blue-600 font-bold">Client Integration</span>
                      <span>Final Viva</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section id="about" className="py-16 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xs uppercase font-bold text-blue-600 tracking-wider mb-2">About The System</h2>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              Digitizing Internship Governance & Progress Monitoring
            </p>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
              The Internship Tracking System replaces manual logbooks, email-based report exchanges, and fragmented spreadsheets with a compliant, institutional-grade portal. From internship discovery and verified documents to biometric attendance and final academic viva grading, every workflow is transparently tracked.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 text-left">
            {[
              { label: 'Centralized Placements', desc: 'Direct matching of students to vetted partner organizations.', icon: Building2 },
              { label: 'Attendance Logs', desc: 'Industrial supervisor verification with automated leave flags.', icon: CalendarCheck2 },
              { label: 'Progress Reports', desc: 'Weekly and monthly submissions with academic feedback loops.', icon: FileCheck },
              { label: 'Objective Evaluation', desc: '5-point rubric grading on technical skill and work discipline.', icon: Award },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{f.label}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-normal">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How It Works Section */}
      <section id="how-it-works" className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs uppercase font-bold text-blue-600 tracking-wider mb-2">Workflow Lifecycle</h2>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              How the Internship Tracking System Works
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Student Registration',
                desc: 'Students create profiles with verified academic credentials, programs, and technical skills.',
              },
              {
                step: '02',
                title: 'Apply for Internship',
                desc: 'Browse approved opportunities from partner companies, submit tailored cover letters and CVs.',
              },
              {
                step: '03',
                title: 'Track Progress',
                desc: 'Log daily working hours, maintain attendance, and receive supervisor sprint signoffs.',
              },
              {
                step: '04',
                title: 'Reports & Evaluation',
                desc: 'Upload weekly progress reports and receive final rubric evaluation scores from industry supervisors.',
              },
            ].map((s) => (
              <div key={s.step} className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs relative">
                <span className="text-2xl font-black text-blue-600/30 block mb-2">{s.step}</span>
                <h3 className="text-sm font-bold text-slate-900 mb-1.5">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Modules Section */}
      <section id="modules" className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs uppercase font-bold text-blue-600 tracking-wider mb-2">Platform Capabilities</h2>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              Dedicated Role-Based Portals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Student Portal',
                role: 'STUDENT',
                icon: GraduationCap,
                features: ['Internship Applications & Status', 'Weekly & Monthly Report Filing', 'Attendance & Progress Milestone Tracking', 'Document Vault & CV Management'],
              },
              {
                title: 'Supervisor Tools',
                role: 'SUPERVISOR',
                icon: Users,
                features: ['Assigned Intern Progress Oversight', 'Attendance Verification & Logging', 'Sprint Report Review & Feedback', 'Midterm & Final Rubric Evaluations'],
              },
              {
                title: 'Coordinator Workspace',
                role: 'COORDINATOR',
                icon: TrendingUp,
                features: ['Student & Supervisor Allocation', 'Partner Company Approval', 'Application Acceptance Sanctions', 'Comprehensive Analytics & Viva Schedules'],
              },
              {
                title: 'Partner Organization Portal',
                role: 'PARTNER',
                icon: Building2,
                features: ['Internship Opening Postings', 'Candidate Review & Acceptance', 'Mentor & Supervisor Assignment', 'Performance Feedback'],
              },
              {
                title: 'HOD / Administration',
                role: 'ADMIN',
                icon: ShieldCheck,
                features: ['Role-Based User Permissions', 'System Audit Trail Logging', 'PostgreSQL Backend Persistence', 'Institutional Health Monitoring'],
              },
              {
                title: 'Communication & Alerts',
                role: 'STUDENT',
                icon: FileCheck,
                features: ['Internal Role-Gated Messaging', 'Actionable Status Notifications', 'Audit Tracking for Compliance', 'Automated Deadline Alerts'],
              },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.title} className="p-6 rounded-xl border border-slate-200 bg-slate-50/40 hover:border-blue-300 hover:shadow-xs transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-3">{mod.title}</h3>
                    <ul className="space-y-2 mb-6">
                      {mod.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => onSelectRoleDemo && onSelectRoleDemo(mod.role)}
                    className="w-full py-2 px-3 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-white hover:bg-blue-50 border border-blue-200 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Launch {mod.title}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="mt-auto bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="text-base font-bold text-white tracking-tight">Internship Tracking System</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Online Internship Management & Tracking Platform for Master of Computer Applications (MCA) academic programs and partnering enterprises.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Portals</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li><button onClick={() => onSelectRoleDemo && onSelectRoleDemo('STUDENT')} className="hover:text-white">Student Portal</button></li>
                <li><button onClick={() => onSelectRoleDemo && onSelectRoleDemo('SUPERVISOR')} className="hover:text-white">Supervisor Workspace</button></li>
                <li><button onClick={() => onSelectRoleDemo && onSelectRoleDemo('COORDINATOR')} className="hover:text-white">Coordinator Portal</button></li>
                <li><button onClick={() => onSelectRoleDemo && onSelectRoleDemo('PARTNER')} className="hover:text-white">Partner Organization Portal</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">Modules</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>Application Tracking</li>
                <li>Biometric & Supervisor Attendance</li>
                <li>Weekly / Monthly Progress Reports</li>
                <li>Rubric Performance Evaluations</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">System Architecture</h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Built with React, TypeScript, and compliant REST API contracts compatible with Django REST Framework and PostgreSQL database persistence.
              </p>
              <div className="inline-block px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-3xs font-mono text-emerald-400">
                ● REST Endpoints Active
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
            <p>© 2026 Internship Tracking System. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#about" className="hover:text-slate-400">About</a>
              <a href="#how-it-works" className="hover:text-slate-400">How It Works</a>
              <a href="#modules" className="hover:text-slate-400">Modules</a>
              <button onClick={onLoginClick} className="hover:text-slate-400">Sign In</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
