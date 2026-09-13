import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EVALUATION_CRITERIA } from '../../data/mockData';
import { EvaluationRating } from '../../types';
import { Award, Star, CheckCircle2, X } from 'lucide-react';

interface SupervisorEvaluationFormProps {
  studentId: string;
  onClose: () => void;
}

export const SupervisorEvaluationForm: React.FC<SupervisorEvaluationFormProps> = ({
  studentId,
  onClose,
}) => {
  const { applications, submitEvaluation } = useApp();

  const studentApp = applications.find((a) => a.studentId === studentId);
  const studentName = studentApp ? studentApp.studentName : 'Student Candidate';

  const [evaluationType, setEvaluationType] = useState<'MIDTERM' | 'FINAL'>('MIDTERM');
  const [feedback, setFeedback] = useState(
    'Demonstrated high technical competence and reliability throughout the milestone deliverables.'
  );

  const [ratings, setRatings] = useState<Record<string, number>>({
    crit_1: 5,
    crit_2: 4,
    crit_3: 5,
    crit_4: 5,
    crit_5: 4,
  });

  const [comments, setComments] = useState<Record<string, string>>({
    crit_1: 'Strong analytical foundation and database modeling skills.',
    crit_2: 'Writes clean, modular components.',
    crit_3: 'Participates proactively in team discussions.',
    crit_4: 'Punctual with 100% scheduled attendance.',
    crit_5: 'Quickly picked up PostgreSQL tuning.',
  });

  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Calculate percentage: total scored / max possible (5 * 5 = 25) * 100
  const totalScore = (Object.values(ratings) as number[]).reduce((a, b) => a + b, 0);
  const maxPossible = EVALUATION_CRITERIA.length * 5;
  const overallScore = Math.round((totalScore / maxPossible) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedRatings: EvaluationRating[] = EVALUATION_CRITERIA.map((crit) => ({
      criterionId: crit.id,
      criterionName: crit.name,
      score: ratings[crit.id] || 4,
      comment: comments[crit.id] || '',
    }));

    submitEvaluation(studentId, evaluationType, formattedRatings, feedback, overallScore);
    setSubmittedSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl space-y-5 my-8">
        <div className="flex items-start justify-between pb-3 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-3xs font-bold border border-purple-200 uppercase">
              Formal Industrial Rubric
            </div>
            <h2 className="text-lg font-bold text-slate-900 mt-1">
              Evaluate Student: {studentName}
            </h2>
            <p className="text-xs text-slate-500">
              Master of Computer Applications • Semester IV Capstone Industrial Evaluation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedSuccess ? (
          <div className="p-8 text-center bg-emerald-50 rounded-2xl text-emerald-900 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold">Evaluation Submitted Successfully!</h3>
            <p className="text-xs text-emerald-700">
              Score: {overallScore}% • Recorded in institutional audit log and notified to student & coordinator.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div>
                <label className="block text-3xs font-bold text-slate-600 uppercase mb-1">
                  Evaluation Stage
                </label>
                <select
                  value={evaluationType}
                  onChange={(e) => setEvaluationType(e.target.value as 'MIDTERM' | 'FINAL')}
                  className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 font-semibold"
                >
                  <option value="MIDTERM">Midterm Capstone Evaluation</option>
                  <option value="FINAL">Final Project Assessment</option>
                </select>
              </div>

              <div className="text-right">
                <span className="text-3xs font-bold text-slate-400 uppercase block">Computed Score</span>
                <span className="text-2xl font-black text-blue-600">{overallScore}%</span>
              </div>
            </div>

            {/* Rubric Matrix */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Performance Rating (1 = Poor, 5 = Outstanding)
              </h3>

              {EVALUATION_CRITERIA.map((crit) => (
                <div
                  key={crit.id}
                  className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{crit.name}</p>
                      <p className="text-3xs text-slate-500">{crit.description}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRatings((prev) => ({ ...prev, [crit.id]: val }))}
                          className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center border transition-all ${
                            ratings[crit.id] === val
                              ? 'bg-blue-600 border-blue-600 text-white shadow-2xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>

                  <input
                    type="text"
                    value={comments[crit.id] || ''}
                    onChange={(e) => setComments((prev) => ({ ...prev, [crit.id]: e.target.value }))}
                    placeholder="Specific remarks for this criterion..."
                    className="w-full px-2.5 py-1 text-3xs bg-white border border-slate-200 rounded-md text-slate-800"
                  />
                </div>
              ))}
            </div>

            {/* Overall Feedback */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Comprehensive Supervisor Recommendation & Feedback
              </label>
              <textarea
                rows={3}
                required
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2.5 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm flex items-center gap-1.5"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Submit Formal Evaluation</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
