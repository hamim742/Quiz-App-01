import { Button } from '@/components/ui/button';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  nextQuestion,
  previuosQuestion,
  selectQuiz,
} from '@/redux/quiz/QuizSlice';
import toast from 'react-hot-toast';

export default function ButtonController() {
  const { userAnwser, currentQuestionIndex } = useAppSelector(selectQuiz);
  const dispatch = useAppDispatch();
  const handelNextBtn = () => {
    console.log(userAnwser);
    if (userAnwser[currentQuestionIndex] !== null) {
      dispatch(nextQuestion());
    } else {
      toast.error('Please answer all question');
    }
  };

  const handelPrviousBtn = () => {
    dispatch(previuosQuestion());
  };
  return (
    <div className='flex justify-between'>
      <Button onClick={handelPrviousBtn}>Previous</Button>
      <Button onClick={handelNextBtn}>Next</Button>
    </div>
  );
}
