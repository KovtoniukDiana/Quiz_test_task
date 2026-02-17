import { type Request, type Response } from "express";
import { quizService } from "./quiz.service.js";

class QuizController {
    async createQuiz(req: Request, res: Response) {
        try {
            const quiz = await quizService.createQuiz(req.body);
            return res.status(201).json(quiz);

        } catch (error: any) {
            return res.status(400).json({ message: error.message });
        }
    }

    async getAllQuizzes(req: Request, res: Response): Promise<Response> {
        try {
            const quizzes = await quizService.getAllQuizzes();
            return res.json(quizzes);
            
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async getQuizById(req: Request, res: Response): Promise<Response> {
        try {
            const quiz = await quizService.getQuizById(req.params.id as string);
            if (!quiz) {
                return res.status(404).json({ message: 'Квіз не знайдено' });
            }
            return res.json(quiz);

        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }

    async deleteQuiz(req: Request, res: Response): Promise<Response> {
        try {
            await quizService.deleteQuiz(req.params.id as string);
            return res.status(204).send();
        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    }
}

export const quizController = new QuizController();

