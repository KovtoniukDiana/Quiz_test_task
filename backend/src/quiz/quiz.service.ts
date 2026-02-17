import prisma from "../utils/prismaClient.js";
import { type IQuiz, type CreateQuizDto } from "../types/quiz.type.js";


class QuizService {
    
    async createQuiz(data: CreateQuizDto): Promise<IQuiz> {
        const quiz = await prisma.quiz.create({
            data: {
                title: data.title,
                questions: {
                    create: data.questions
                }
            },
            include: { questions: true }
        })

        return quiz as unknown as IQuiz;
    }

    async getAllQuizzes() {
        return await prisma.quiz.findMany({
            include: { _count: { select: { questions: true } } },
            orderBy: { createdAt: 'desc' }
        })
    }

    async getQuizById(id: string) {
        return await prisma.quiz.findUnique({
            where: { id },
            include: { questions: true },
        });
    }

    async deleteQuiz(id: string) {
        return await prisma.quiz.delete({
            where: { id },
        });
    }
}

export const quizService = new QuizService();