import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Award, Star, UserCheck, MessageSquare, CheckCircle2 } from 'lucide-react';

export const StudentEvaluations: React.FC = () => {
  const { currentUser } = useAuth();
  const { evaluations } = useApp();

  const myEvaluations = evaluations.filter((e) => e.studentId === currentUser?.id);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Performance Evaluations & Assessment Rubric
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Formal evaluations submitted by industrial supervisor and validated for university academic grade
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-50 text-blue-700 rounded-xl border border-blue-200 text-xs font-semibold">
          <Award className="w-4 h-4 text-blue-600" />
          <span>Semester IV Capstone Weightage: 40%</span>
        </div>
      </div>

      {myEvaluations.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center text-slate-500">
          <Award className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-800">No Evaluations Recorded Yet</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Midterm evaluations are scheduled after week 12 of the internship placement cycle.
          </p>
        </div>
      ) : (
        myEvaluations.map((ev) => (
          <div key={ev.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-3xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 uppercase">
                    {ev.evaluationType} ASSESSMENT
                  </span>
                  <span className="text-3xs text-slate-400 font-mono">Date: {ev.createdAt}</span>
                </div>
                <h2 className="text-base font-bold text-slate-900 mt-1">
                  Industrial Supervisor Evaluation Report
                </h2>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>Evaluator: {ev.supervisorName}</span>
                </p>
              </div>

              <div className="flex items-center gap-3 bg-blue-50/60 px-4 py-2.5 rounded-xl border border-blue-100">
                <div>
                  <span className="text-3xs font-bold text-blue-600 uppercase block">Overall Grade</span>
                  <span className="text-2xl font-black text-slate-900">{ev.overallScore}%</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                  {ev.overallScore >= 90 ? 'A+' : 'A'}
                </div>
              </div>
            </div>

            {/* Rubric Criteria Ratings */}
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Rubric Criteria Breakdown (Scale 1–5)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {ev.ratings.map((r) => (
                  <div
                    key={r.criterionId}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-semibold text-slate-900">{r.criterionName}</h4>
                      {r.comment && (
                        <p className="text-3xs text-slate-500 mt-0.5">{r.comment}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="flex text-amber-400">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= r.score ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-extrabold text-slate-900 ml-1">
                        {r.score}/5
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Supervisor Remarks */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <h3 className="text-xs font-bold text-slate-900 mb-1.5 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                <span>Formal Supervisor Recommendation & Commendation</span>
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                "{ev.feedback}"
              </p>
              <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center gap-1 text-3xs text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Endorsed by Department of Computer Applications Academic Board</span>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};
