import React, { useState } from 'react'
import quizLogo from '../assets/quick_quiz.png';
import Questions from './Questions';
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';

/*custom hooks*/
import { MoveNextQuestion, MovePrevQuestion } from '../hooks/FetchQuestion';

import PushAnswer from "../hooks/PushAnswer";

/* redux store import */
import { useSelector, useDispatch } from 'react-redux'; //Redux-Store se data nikalne ka hook

export default function Quiz() {
    const [check, setChecked] = useState(undefined);

    const result = useSelector(state => state.result.result);
    const { queue, trace } = useSelector(state => state.questions);
    const dispatch = useDispatch();

    // useEffect(() => {
    //     console.log(result);
    //     console.log(queue);
    //     console.log(trace);
    // }, [result, queue, trace]);

    function onNext() {
        console.log("On next Click");
        if (trace < queue.length) {
            dispatch(MoveNextQuestion());

            /*Insert a new result in a array*/
            if (result.length <= trace) {
                dispatch(PushAnswer(check))
            }
        }
        setChecked(undefined);
    }
    function onPrev() {
        console.log("On prev Click");
        if (trace > 0) {
            dispatch(MovePrevQuestion());
        }
    }
    function onChecked(check) {
        setChecked(check);
    }

    /*finished exam after the last question*/
    if (result.length && result.length >= queue.length) {
        return <Navigate to={'/result'} replace="true"></Navigate>
    }
    return (
        <div className="quiz-center">

            <div className="quiz-card">

                <img src={quizLogo} alt="Quiz_App" className="quiz-logo" />

                <Questions onChecked={onChecked} />

                <div className="grid">
                    {
                        trace > 0 && (
                            <button className='btn prev' onClick={onPrev}>
                                Prev
                            </button>
                        )
                    }

                    <button className="btn next" onClick={onNext}>
                        {trace === queue.length - 1 ? 'Submit' : 'Next'}
                    </button>
                </div>

            </div>

        </div>
    );
}
