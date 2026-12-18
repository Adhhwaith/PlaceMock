import React, { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, AlertCircle, ArrowLeft, ArrowRight, Award, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizModal({ quiz, onClose, onComplete }) {
  // Ensure we have exactly 20 questions
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({}); // { [questionIndex]: 'A' | 'B' | 'C' | 'D' }
  const [secondsRemaining, setSecondsRemaining] = useState((quiz?.durationMinutes || 25) * 60);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [results, setResults] = useState(null);

  useEffect(() => {
    if (!quiz) return;
    let qs = quiz.questions || [];

    // If quiz has fewer than 20 questions in mock, generate mock questions to ensure exact 20 questions requirement
    if (qs.length < 20) {
      const needed = 20 - qs.length;
      const additional = Array.from({ length: needed }, (_, i) => ({
        _id: `q_pad_${i + 1}`,
        text: `Question ${qs.length + i + 1} (${quiz.category}): Which statement best describes the fundamental design principle or optimization technique for this placement topic?`,
        options: [
          { id: 'A', text: 'Optimal memory utilization with logarithmic time complexity' },
          { id: 'B', text: 'Linear search fallback without indexing' },
          { id: 'C', text: 'Unbounded recursion resulting in call-stack overflow' },
          { id: 'D', text: 'Blocking synchronous execution in event-driven architecture' },
        ],
        correctAnswer: 'A',
        explanation: 'Option A demonstrates the optimal, industry-standard solution evaluated in campus recruitment drives.',
      }));
      qs = [...qs, ...additional];
    } else if (qs.length > 20) {
      qs = qs.slice(0, 20);
    }

    setQuestions(qs);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setResults(null);
    setCurrentIdx(0);
    setSecondsRemaining((quiz.durationMinutes || 25) * 60);
  }, [quiz]);

  // Countdown timer
  useEffect(() => {
    if (isSubmitted || secondsRemaining <= 0) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isSubmitted, secondsRemaining]);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionId) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIdx]: optionId,
    }));
  };

  const handleSubmitQuiz = () => {
    if (isSubmitted) return;

    let correctCount = 0;
    let wrongCount = 0;
    const answerBreakdown = [];

    questions.forEach((q, idx) => {
      const selected = selectedAnswers[idx];
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) correctCount++;
      else wrongCount++;

      answerBreakdown.push({
        questionId: q._id,
        selectedOption: selected || 'Unanswered',
        correctOption: q.correctAnswer,
        isCorrect,
      });
    });

    const percentage = Math.round((correctCount / 20) * 100);
    const passed = percentage >= 60;

    const res = {
      quizId: quiz._id,
      quizTitle: quiz.title,
      category: quiz.category,
      totalQuestions: 20,
      score: correctCount,
      correctCount,
      wrongCount,
      percentage,
      passed,
      timeTakenSeconds: (quiz.durationMinutes || 25) * 60 - secondsRemaining,
      submittedAt: new Date().toISOString(),
      answerBreakdown,
    };

    setResults(res);
    setIsSubmitted(true);

    if (passed) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#1DB954', '#ffffff', '#1ed760'],
        });
      } catch (e) {}
    }

    if (onComplete) {
      onComplete(res);
    }
  };

  if (!quiz) return null;

  const currentQ = questions[currentIdx] || { text: 'Loading question...', options: [] };
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="modal-overlay">
      <div
        className="modal-content"
        style={{
          maxWidth: '850px',
          width: '95%',
          background: '#161616',
          border: '1px solid var(--border-medium)',
        }}
      >
        {/* Modal Top Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-subtle)',
            paddingBottom: '16px',
            marginBottom: '20px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-green">{quiz.category}</span>
              <span className="badge badge-blue">20 Questions</span>
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '6px' }}>{quiz.title}</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {!isSubmitted && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'var(--bg-surface-elevated)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--border-subtle)',
                  fontWeight: 700,
                  color: secondsRemaining < 300 ? 'var(--text-negative)' : 'var(--accent-green)',
                }}
              >
                <Clock size={16} />
                <span>{formatTime(secondsRemaining)}</span>
              </div>
            )}
            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
              }}
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* RESULTS VIEW */}
        {isSubmitted && results ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div
              style={{
                width: '74px',
                height: '74px',
                borderRadius: '50%',
                background: results.passed ? 'var(--accent-green-subtle)' : 'rgba(241, 94, 108, 0.15)',
                color: results.passed ? 'var(--accent-green)' : 'var(--text-negative)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <Award size={38} />
            </div>

            <h3 style={{ fontSize: '1.6rem', fontWeight: 800 }}>
              {results.passed ? 'Assessment Passed! 🎉' : 'Assessment Completed'}
            </h3>
            <p style={{ color: 'var(--text-subdued)', marginTop: '4px' }}>
              {results.passed
                ? 'Great performance! Your score qualifies for top-tier campus placement rounds.'
                : 'Keep practicing! Review your answers below to sharpen your knowledge.'}
            </p>

            {/* Score Cards Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
                margin: '28px 0',
              }}
            >
              <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Score
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>
                  {results.score} / 20
                </div>
              </div>
              <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Percentage
                </div>
                <div
                  style={{
                    fontSize: '1.6rem',
                    fontWeight: 800,
                    color: results.percentage >= 60 ? 'var(--accent-green)' : 'var(--text-negative)',
                  }}
                >
                  {results.percentage}%
                </div>
              </div>
              <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Correct
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-green)' }}>
                  {results.correctCount}
                </div>
              </div>
              <div style={{ background: '#1c1c1c', padding: '16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Wrong
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-negative)' }}>
                  {results.wrongCount}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', marginTop: '20px' }}>
              <button className="btn-spotify" onClick={onClose}>
                Return to Dashboard
              </button>
            </div>
          </div>
        ) : (
          /* ACTIVE QUIZ TAKING INTERFACE */
          <div>
            {/* Question Progress Tracker */}
            <div style={{ marginBottom: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.8rem',
                  color: 'var(--text-subdued)',
                  marginBottom: '8px',
                }}
              >
                <span>
                  Question <strong>{currentIdx + 1}</strong> of <strong>20</strong>
                </span>
                <span>
                  Answered: <strong>{answeredCount}</strong> / 20
                </span>
              </div>
              <div className="progress-bar-bg">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${((currentIdx + 1) / 20) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Quick 20-Question Grid Navigation Bar */}
            <div
              style={{
                display: 'flex',
                gap: '6px',
                flexWrap: 'wrap',
                marginBottom: '24px',
                padding: '10px',
                background: '#1c1c1c',
                borderRadius: '10px',
              }}
            >
              {questions.map((_, i) => {
                const isAnswered = selectedAnswers[i] !== undefined;
                const isCurrent = currentIdx === i;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentIdx(i)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      border: isCurrent ? '2px solid var(--accent-green)' : '1px solid var(--border-subtle)',
                      background: isCurrent
                        ? 'var(--accent-green)'
                        : isAnswered
                        ? 'rgba(29, 185, 84, 0.25)'
                        : 'var(--bg-surface-elevated)',
                      color: isCurrent ? '#000' : isAnswered ? 'var(--accent-green)' : 'var(--text-subdued)',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            {/* Current Question Body */}
            <div
              style={{
                background: 'var(--bg-surface-elevated)',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                marginBottom: '24px',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--accent-green)',
                  textTransform: 'uppercase',
                  marginBottom: '8px',
                }}
              >
                Question {currentIdx + 1} of 20 • {currentQ.difficulty || 'Medium'} Difficulty
              </div>
              <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', lineHeight: '1.6' }}>
                {currentQ.text}
              </div>

              {/* Options */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                {(currentQ.options || []).map((opt) => {
                  const isSelected = selectedAnswers[currentIdx] === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      style={{
                        padding: '14px 18px',
                        borderRadius: 'var(--radius-md)',
                        background: isSelected ? 'rgba(29, 185, 84, 0.15)' : '#181818',
                        border: isSelected ? '1.5px solid var(--accent-green)' : '1px solid var(--border-subtle)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '14px',
                        transition: 'var(--transition-smooth)',
                      }}
                    >
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: isSelected ? 'var(--accent-green)' : 'var(--bg-surface-elevated)',
                          color: isSelected ? '#000' : 'var(--text-subdued)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          flexShrink: 0,
                        }}
                      >
                        {opt.id}
                      </div>
                      <div style={{ fontSize: '0.92rem', color: isSelected ? '#fff' : 'var(--text-subdued)' }}>
                        {opt.text}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                className="btn-secondary"
                onClick={() => setCurrentIdx((p) => Math.max(0, p - 1))}
                disabled={currentIdx === 0}
                style={{ opacity: currentIdx === 0 ? 0.4 : 1 }}
              >
                <ArrowLeft size={16} /> Previous
              </button>

              <div style={{ display: 'flex', gap: '12px' }}>
                {currentIdx < 19 ? (
                  <button
                    className="btn-secondary"
                    onClick={() => setCurrentIdx((p) => Math.min(19, p + 1))}
                  >
                    Next <ArrowRight size={16} />
                  </button>
                ) : (
                  <button className="btn-spotify" onClick={handleSubmitQuiz}>
                    Submit All 20 Questions
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
