import React, { useEffect, useState } from 'react';
import { quizService } from '../services/quizApi';
import { Link } from 'react-router-dom';

export default function QuizList() {
    
  const [quizzes, setQuizzes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQuizzes = async () => {
      try {
        const data = await quizService.getAll();
        setQuizzes(data);

      } catch (err) {
        console.error("Помилка при завантаженні:", err);

      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchQuizzes();
  }, []);


  const handleDelete = async (id: string) => {
    
    try {
    await quizService.delete(id);

    setQuizzes(quizzes.filter(q => q.id !== id));
    } catch (err) {
    alert('Не вдалося видалити квіз');
    }
  };

  if (loading) return <div className="text-center mt-10">Завантаження...</div>;

  return (
    <div className="max-w-4xl p-6 w-[85%]">
      <div className="flex items-start">
        <h1 className="text-3xl font-bold">Мої квізи</h1>
      </div>

      {quizzes.length === 0 ? (
        <p className="text-gray-500 text-center">Квізів ще немає. Створіть перший!</p>
      ) : (
        <div className="grid gap-4">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="p-5 bg-white shadow-md rounded-lg border border-gray-100 flex justify-between items-center">
                <div>
                    <h3 className="text-xl font-semibold">{quiz.title}</h3>
                    <p className="text-sm text-gray-500">Питань: {quiz.questions?.length || 0}</p>
                </div>

                <div className='flex gap-5'>
                    <Link to={`/${quiz.id}`} className="text-indigo-600 hover:underline font-medium">
                        Пройти →
                    </Link>

                    <button 
                        onClick={() => handleDelete(quiz.id)}
                        className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                        title="Видалити"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}