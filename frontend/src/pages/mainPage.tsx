import QuizList from "../components/quizList";
import { Link } from 'react-router-dom';


export default function MainPage() {
  return (
    <div className="flex flex-col pt-10 items-center">
      <Link to={'/create'} className="text-indigo-600 hover:underline font-medium">
        Перейти на сторінку створення квізів
      </Link>

      <QuizList />
    </div>
    
  )
}
