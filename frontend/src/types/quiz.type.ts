export type QuestionType = 'BOOLEAN' | 'INPUT' | 'SELECT';

export interface Question {
  id?: string;
  text: string;
  type: QuestionType;
}

export interface Quiz {
  id: string;
  title: string;
  questions?: Question[];
  _count?: {
    questions: number;
  };
}

export interface CreateQuizDto {
  title: string;
  questions: Omit<Question, 'id'>[];
}