import { createSlice } from "@reduxjs/toolkit";

export const questionReducer = createSlice({
    name: 'questions',
    initialState: {
        queue: [],
        answers: [],
        trace: 0
    },
    reducers: {

        // ✅ FIXED
        startExamAction: (state, action) => {
            const { questions, answers } = action.payload;

            state.queue = questions;
            state.answers = answers;
        },

        moveNextAction: (state) => {
            state.trace += 1;
        },

        movePrevAction: (state) => {
            state.trace -= 1;
        },

        resetAllAction: (state) => {
            state.queue = [];
            state.answers = [];
            state.trace = 0;
        }
    }
})

export const { startExamAction, moveNextAction, movePrevAction, resetAllAction } = questionReducer.actions;
export default questionReducer.reducer;