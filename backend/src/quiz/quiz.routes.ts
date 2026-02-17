import { Router } from "express";
import { quizController } from "./quiz.controller.js";

const quizRouter = Router();

quizRouter.post('/quizzes', quizController.createQuiz);
quizRouter.get('/quizzes', quizController.getAllQuizzes);
quizRouter.get('/quizzes/:id', quizController.getQuizById);
quizRouter.delete('/quizzes/:id', quizController.deleteQuiz);

export default quizRouter;