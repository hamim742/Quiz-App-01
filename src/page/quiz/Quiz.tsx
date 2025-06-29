import {  selectQuiz, userAns } from '@/redux/quiz/QuizSlice';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ButtonController from '@/page/quiz/ButtonController';

export default function Quiz() {
  const { questions, currentQuestionIndex, userAnwser } =
    useAppSelector(selectQuiz);

  const dispatch = useAppDispatch();
  const curentQuestion = questions[currentQuestionIndex];
  const userAnser = userAnwser[currentQuestionIndex];
  console.log(questions);
  const handelAnswer = (ans: string) => {
    console.log(userAnwser);
    dispatch(
      userAns({
        questionIndex: currentQuestionIndex,
        anwser: ans,
      })
    );
    // dispatch(increment());
  };
  return (
    <div className='flex justify-center'>
      <Card className='w-[450px] '>
        <CardHeader>
          <CardTitle>{curentQuestion.question}</CardTitle>
          <CardContent>
            <div className='flex flex-col gap-3 mt-4'>
              {curentQuestion.options.map((option: string, idx: number) => (
                <Button
                  variant={userAnser === option ? 'default' : 'outline'}
                  onClick={() => {
                    handelAnswer(option);
                  }}
                  className='hover:bg-green-600'
                  key={idx}
                >
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
         <div className='mt-4'>
           <ButtonController />
         </div>
        </CardHeader>
      </Card>
    </div>
  );
}
