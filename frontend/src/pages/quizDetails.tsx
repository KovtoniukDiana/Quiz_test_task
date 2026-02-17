import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { quizService } from '../services/quizApi';

export default function QuizDetailsPage() {

  const { id } = useParams<{ id: string }>();
  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
        const fetchQuiz = async () => {
            try {
                if (id) {
                const data = await quizService.getById(id);
                setQuiz(data);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchQuiz();
    }, [id]);

  if (loading) return <div className="text-center py-10">Завантаження...</div>;
  if (!quiz) return <div className="text-center py-10 text-red-500">Квіз не знайдено</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="mb-6 flex items-start">
        <Link to="/" className="text-gray-600 hover:text-indigo-600 flex items-center gap-1">
          ← Назад до списку
        </Link>
      </div>

      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
        <div className="p-8 bg-gray-50 border-b border-gray-200">
          <h1 className="text-4xl font-extrabold text-gray-900">{quiz.title}</h1>
          <p className="mt-2 text-gray-500">Загальна кількість питань: {quiz.questions?.length || 0}</p>
        </div>

        <div className="p-8 space-y-6">
          {quiz.questions?.map((question: any, index: number) => (
            <div key={question.id} className="group p-5 border border-gray-100 rounded-lg bg-white hover:border-indigo-200 transition-colors">
              <div className="flex items-start gap-4">
                <span>
                  {index + 1} .
                </span>
                <div className="flex-grow">
                  <p className="text-lg font-semibold text-gray-800 mb-2">{question.text}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider font-bold text-gray-400">Тип:</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                      question.type === 'BOOLEAN' ? 'bg-blue-50 text-blue-600' : 
                      question.type === 'SELECT' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {question.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}