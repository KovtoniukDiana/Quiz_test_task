import { Router } from "express";
import { quizController } from "./quiz.controller.js";

const quizRouter = Router();

quizRouter.post('/', quizController.createQuiz);
quizRouter.get('/', quizController.getAllQuizzes);
quizRouter.get('/:id', quizController.getQuizById);
quizRouter.delete('/:id', quizController.deleteQuiz);

export default quizRouter;