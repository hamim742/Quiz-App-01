import { quizData } from '@/page/quiz/quiz';
import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../store';

const initialState = {
  questions: quizData,
  currentQuestionIndex: 0,
  userAnwser: Array(quizData.length).fill(null),
  isComplete: false,
};
const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    userAns: (state, action) => {
      console.log(state, action);
      const { questionIndex, anwser } = action.payload;
      state.userAnwser[questionIndex] = anwser;

      console.log(questionIndex, anwser);
    },
    nextQuestion: (state) => {
      if (state.currentQuestionIndex < state.userAnwser.length - 1) {
        state.currentQuestionIndex += 1;
      }else{
        state.isComplete = true
      }
    },
    previuosQuestion: (state) => {
      if (0 < state.currentQuestionIndex) {
        state.currentQuestionIndex -= 1;
      }
    },
    reset: (state) => {
      state.currentQuestionIndex = 0;
      state.userAnwser = Array(quizData.length).fill(null);
    },
  },
});

export const { userAns, nextQuestion, previuosQuestion ,reset} = quizSlice.actions;

export const selectQuiz = (state: RootState) => state.quiz;

export default quizSlice.reducer;
