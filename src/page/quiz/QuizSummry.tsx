import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { reset, selectQuiz } from '@/redux/quiz/QuizSlice';

export default function QuizSummry() {
  const { questions, userAnwser } = useAppSelector(selectQuiz);

  const correctAnswers = questions.reduce((count, question, index) => {
    if (question.correctAnswer === userAnwser[index]) {
      return count + 1;
    }
    return count;
  }, 0);

  const incorrectAnswers = questions.length - correctAnswers;
  const percentCorrectAns = ((correctAnswers / questions.length) * 100).toFixed(
    2
  );
  const pr = parseFloat(percentCorrectAns);
  console.log(correctAnswers, incorrectAnswers, percentCorrectAns, pr);
  const dispatch = useAppDispatch();

  const handelRestart = () => {
    dispatch(reset());
    window.location.reload();
  };
  return (
    <div>
      <Card className='w-[450px] mx-auto shadow-xl px-3 py-5'>
        <CardHeader>
          <CardTitle className='text-3xl font-semibold'>Quiz Summry</CardTitle>
        </CardHeader>
        <CardContent className='-mt-4 ml-1'>
          <h3 className='text-xl font-medium'>
            You have got {correctAnswers} out of 10
          </h3>
          <div className='mt-4'>
            <Progress
              className={`h-4 rounded-full [&>div]:bg-green-500 ${
                pr < 30
                  ? '[&>div]:bg-red-500'
                  : pr < 40
                  ? '[&>div]:bg-yellow-500'
                  : pr < 50
                  ? '[&>div]:bg-orange-500'
                  : '[&>div]:bg-green-500'
              }`}
              value={pr}
            />
          </div>
          <div className='flex justify-between mt-2 text-sm'>
            <p className='font-semibold'>
              <span> Progress: </span>
              {pr < 30 ? (
                <span className='text-red-600 font-medium'>{pr}%</span>
              ) : pr < 40 ? (
                <span className='text-yellow-600 font-medium'>{pr}%</span>
              ) : pr < 50 ? (
                <span className='text-orange-600 font-medium'>{pr}%</span>
              ) : (
                <span className='text-green-600 font-medium'>{pr}%</span>
              )}
            </p>
            <p>
              <strong>Performance: </strong>
              {pr < 30 ? (
                <span className='text-red-600 font-medium'>Poor</span>
              ) : pr < 40 ? (
                <span className='text-yellow-600 font-medium'>Average</span>
              ) : pr < 50 ? (
                <span className='text-orange-600 font-medium'>Good</span>
              ) : (
                <span className='text-green-600 font-medium'>Excellent</span>
              )}
            </p>
          </div>
          <div className='mt-2 text-sm'>
            <strong>Incorrect Questions: </strong>{' '}
            <span>
              {incorrectAnswers > 7 ? (
                <span className='text-red-600 font-medium'>
                  {incorrectAnswers}
                </span>
              ) : pr > 5 ? (
                <span className='text-yellow-600 font-medium'>
                  {incorrectAnswers}
                </span>
              ) : pr > 3 ? (
                <span className='text-orange-600 font-medium'>
                  {incorrectAnswers}
                </span>
              ) : (
                <span className='text-green-600 font-medium'>
                  {incorrectAnswers}
                </span>
              )}
            </span>
          </div>
          <h5 className='mt-2 font-medium'>Greate job! Keep practicing 😊</h5>
        </CardContent>
        <CardFooter className='flex justify-center text-sm'>
          <Button
            onClick={handelRestart}
            className={`p-5 text-lg  hover:bg-opacity-80 ${
              pr < 30
                ? 'bg-red-500'
                : pr < 40
                ? 'bg-yellow-500'
                : pr < 50
                ? 'bg-orange-500'
                : 'bg-green-500'
            }`}
          >
            Retry
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
