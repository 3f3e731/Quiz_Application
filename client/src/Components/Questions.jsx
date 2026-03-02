import React, { useEffect, useState } from 'react';
import '../Styles/Question.css';

import { useSelector, useDispatch } from 'react-redux';
import { useFetchQuestion } from '../hooks/FetchQuestion';
import { updateResult } from '../hooks/PushAnswer';

export default function Questions({ onChecked }) {

    const [checked, setChecked] = useState(undefined);

    const { trace, queue } = useSelector(state => state.questions);
    const result = useSelector(state => state.result.result);

    const [{ isLoading, apiData, serverError }] = useFetchQuestion();

    const dispatch = useDispatch();

    const currentQuestion = queue.length > 0 ? queue[trace] : null;   // ✅ SAFE ACCESS

    useEffect(() => {
        setChecked(result[trace]);
    }, [trace, result]);

    function onSelect(i) {
        setChecked(i);
        dispatch(updateResult({ trace, checked: i }));
        onChecked(i);
    }
    console.log(queue)
    console.log(currentQuestion)
    if (isLoading) return <h3 className='text-light'>Loading...</h3>;
    if (serverError) return <h3 className='text-light'>{serverError}</h3>;
    if (!currentQuestion) return null;   // ✅ Prevent crash

    return (
        <div className='questions'>

            {/* 🔥 FIXED FIELD NAME */}
            <h2 className='text-light'>{currentQuestion.questions}</h2>

            <ul key={currentQuestion.id}>
                {
                    currentQuestion.options?.map((option, i) => (
                        <li key={i}>
                            <input
                                type="radio"
                                name="options"
                                id={`q${i}-option`}
                                checked={checked === i}
                                onChange={() => onSelect(i)}
                            />

                            <div className={`check ${checked === i ? 'checked' : ''}`}></div>

                            <label htmlFor={`q${i}-option`}>
                                {option}
                            </label>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}