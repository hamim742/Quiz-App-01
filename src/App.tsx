import { useAppSelector } from './page/app/hooks';
import Quiz from './page/quiz/Quiz';
import QuizSummry from './page/quiz/QuizSummry';
import { selectQuiz } from './redux/quiz/QuizSlice';

export default function App() {
  const { isComplete } = useAppSelector(selectQuiz);
  return (
    <div>
      <h3 className='text-7xl font-semibold text-center mt-10'>Quiz App</h3>
      <div className='mt-15'>{isComplete ? <QuizSummry /> : <Quiz />}</div>
    </div>
  );
}
