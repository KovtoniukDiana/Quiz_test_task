
export type QuestionType = 'BOOLEAN' | 'SELECT' | 'INPUT';

export interface IQuestion {
  id?: string;
  text: string;
  type: QuestionType;
  options?: any;       
  quizId?: string;
}

export interface IQuiz {
  id?: string;
  title: string;
  questions: IQuestion[];
  createdAt?: Date;
}

export interface CreateQuizDto {
  title: string;
  questions: Omit<IQuestion, 'id' | 'quizId'>[]; 
}