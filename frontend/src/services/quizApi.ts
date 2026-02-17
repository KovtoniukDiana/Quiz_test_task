import { Quiz, CreateQuizDto } from '../types/quiz.type';

const BASE_URL = 'http://localhost:5000/api/quizzes'

export const quizService = {
    async getAll(): Promise<Quiz[]> {
        const res = await fetch(`${BASE_URL}/`);
        if (!res.ok) throw new Error("Error fetching quizzes");
        return(res.json())
    },

    async getById(id: string): Promise<Quiz> {
        const response = await fetch(`${BASE_URL}/${id}`);
        if (!response.ok) throw new Error("Quiz wasn't found");
        return response.json();
    },

    async create(data: CreateQuizDto): Promise<Quiz> {
        const response = await fetch(`${BASE_URL}/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
        });
        
        if (!response.ok) throw new Error("Error creating quiz");
        return response.json();
    },

    async delete(id: string): Promise<void> {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error("Error deleting quiz");
  }
}