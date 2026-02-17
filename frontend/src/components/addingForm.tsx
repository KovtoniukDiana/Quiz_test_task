import React, { useState } from 'react'
import { QuestionType } from '../types/quiz.type';
import { quizService } from '../services/quizApi';
import { Link } from 'react-router-dom';


export default function AddingForm() {

    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState<{ text: string; type: QuestionType }[]>([
        {   
            text: '',
            type: 'BOOLEAN' 
        }
    ]);

    const addQuestion = () => {
        setQuestions([...questions, { text: '', type: 'BOOLEAN' }]);
    };

    const removeQuestion = (index: number) => {
        if (questions.length > 1) {
        setQuestions(questions.filter((_, i) => i !== index));
        }
    };

    const updateQuestion = (index: number, field: string, value: string) => {
        const newQuestions = [...questions];
        (newQuestions[index] as any)[field] = value;
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      try {
          await quizService.create({ title, questions });
          setTitle('');
          setQuestions([{ text: '', type: 'BOOLEAN' }]);

      } catch (err) {
          alert('Помилка при збереженні');
      }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10">
      <Link to={'/'} className="text-indigo-600 hover:underline font-medium">
          Переглянути список всіх квізів
      </Link>
      <h2 className="text-2xl font-bold mb-6">Створити новий квіз</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block font-semibold mb-2">Назва квізу</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded-md outline-indigo-500"
            placeholder="Введіть назву..."
          />
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold">Запитання:</h3>
          {questions.map((q, index) => (
            <div key={index} className="p-4 border rounded-lg bg-gray-50 relative">
              <button
                type="button"
                onClick={() => removeQuestion(index)}
                className="absolute top-[20%] right-6 text-red-500 text-sm hover:underline bg-white"
              >
                Видалити
              </button>
              
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder={`Запитання №${index + 1}`}
                  value={q.text}
                  onChange={(e) => updateQuestion(index, 'text', e.target.value)}
                  className="w-full p-2 border rounded-md"
                />
                
                <select
                  value={q.type}
                  onChange={(e) => updateQuestion(index, 'type', e.target.value)}
                  className="w-full p-2 border rounded-md bg-white"
                >
                  <option value="BOOLEAN">Так / Ні</option>
                  <option value="INPUT">Текстове поле</option>
                  <option value="SELECT">Вибір варіанту (Select)</option>
                </select>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addQuestion}
          className="w-full py-2 bg-gray-200 rounded-md hover:bg-gray-300 transition"
        >
          + Додати запитання
        </button>

        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 transition"
        >
          Зберегти квіз
        </button>
      </form>
    </div>
)}
