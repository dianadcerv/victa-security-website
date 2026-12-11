import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Info, RotateCcw } from 'lucide-react';
import { QUIZ_COOK_NO, QUIZ_COOK_YES, QUIZ_QUESTIONS } from '../../data/grantReady';

const buttonBase =
  'px-6 py-3 rounded-lg font-semibold border transition focus:outline-none focus:ring-2 focus:ring-amber-500';

export default function GrantEligibilityQuiz({ onContact }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [stopMessage, setStopMessage] = useState('');

  const finished = step >= QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[step];

  const answer = (value) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    if (question.stopIf && question.stopIf === value) {
      setStopMessage(question.stopMessage);
    } else {
      setStep((prev) => prev + 1);
    }
  };

  const goBack = () => {
    if (stopMessage) {
      setStopMessage('');
      return;
    }
    setStep((prev) => Math.max(0, prev - 1));
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setStopMessage('');
  };

  const canGoBack = Boolean(stopMessage) || step > 0;

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 space-y-6" aria-live="polite">
      {stopMessage ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Info className="text-amber-500 flex-shrink-0 mt-1" size={24} aria-hidden />
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">This program may not fit</h3>
              <p className="text-slate-300">{stopMessage}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onContact}
              className={`${buttonBase} bg-amber-500 text-slate-950 border-amber-500 hover:bg-amber-400`}
            >
              Talk with Victa
            </button>
            <button
              type="button"
              onClick={goBack}
              className={`${buttonBase} border-slate-700 text-slate-300 hover:border-amber-500 hover:text-amber-500`}
            >
              Change my answer
            </button>
          </div>
        </div>
      ) : finished ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="text-emerald-500 flex-shrink-0 mt-1" size={24} aria-hidden />
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">You may be a fit</h3>
              <p className="text-slate-300">{answers.cook === 'yes' ? QUIZ_COOK_YES : QUIZ_COOK_NO}</p>
              {answers.prior === 'yes' && (
                <p className="text-slate-300">Be ready to list your prior state or federal security awards.</p>
              )}
              <p className="text-slate-300">
                Get the checklist and we will email you when the 2027 application opens.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#signup"
              className={`${buttonBase} bg-amber-500 text-slate-950 border-amber-500 hover:bg-amber-400`}
            >
              Get the checklist
            </a>
            <button
              type="button"
              onClick={restart}
              className={`${buttonBase} inline-flex items-center gap-2 border-slate-700 text-slate-300 hover:border-amber-500 hover:text-amber-500`}
            >
              <RotateCcw size={16} aria-hidden />
              Start over
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-slate-400">
            Question {step + 1} of {QUIZ_QUESTIONS.length}
          </p>
          <h3 className="text-2xl font-semibold">{question.text}</h3>
          {question.help && <p className="text-slate-400">{question.help}</p>}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => answer('yes')}
              className={`${buttonBase} border-slate-700 text-slate-50 hover:border-amber-500 hover:text-amber-500`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => answer('no')}
              className={`${buttonBase} border-slate-700 text-slate-50 hover:border-amber-500 hover:text-amber-500`}
            >
              No
            </button>
          </div>
          {canGoBack && (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-amber-500 transition"
            >
              <ArrowLeft size={16} aria-hidden />
              Back
            </button>
          )}
        </div>
      )}
    </div>
  );
}
