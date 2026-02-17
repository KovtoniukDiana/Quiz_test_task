import "dotenv/config";
import express from 'express';
import cors from 'cors';
import quizRouter from "./quiz/quiz.routes.js";


const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
}
));

app.use(express.json());

app.use('/api/quizzes', quizRouter);


export default app;
