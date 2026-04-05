import { useEffect, useState } from 'react';
import api from '../services/api';

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/api/exams');
        setExams(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []);

  const selectExam = (exam) => {
    setSelected(exam);
    setAnswers({});
    setResult(null);
  };

  const handleAnswerChange = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const submitExam = async () => {
    if (!selected) return;
    const payload = {
      answers: Object.entries(answers).map(([questionId, answer]) => ({ questionId, answer })),
    };
    try {
      const res = await api.post(`/api/exams/submit/${selected.id}`, payload);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Submission failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Exams</h1>
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="space-y-4">
            {exams.map((exam) => (
              <button key={exam.id} onClick={() => selectExam(exam)} className={`w-full text-left p-5 rounded-3xl border ${selected?.id === exam.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200 bg-white'}`}>
                <h2 className="text-xl font-semibold">{exam.title}</h2>
                <p className="text-slate-600">{exam.course?.title} · {exam.subject}</p>
                <p className="mt-2 text-sm text-slate-500">Duration: {exam.durationMinutes} minutes</p>
              </button>
            ))}
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            {selected ? (
              <>
                <h2 className="text-2xl font-semibold mb-4">{selected.title}</h2>
                {selected.questions.map((question, index) => (
                  <div key={question.id} className="mb-5">
                    <p className="font-semibold">{index + 1}. {question.prompt}</p>
                    <div className="mt-3 grid gap-3">
                      {question.options.map((option) => (
                        <label key={option} className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 hover:border-blue-300 cursor-pointer">
                          <input type="radio" name={question.id} value={option} checked={answers[question.id] === option} onChange={() => handleAnswerChange(question.id, option)} />
                          <span>{option}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button onClick={submitExam} className="mt-4 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700">Submit answers</button>
                {result && (
                  <div className="mt-5 p-4 bg-green-50 border border-green-200 rounded-2xl">
                    <p className="font-semibold">Score: {result.score} / {result.total}</p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-slate-500">Select an exam on the left to start.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exams;