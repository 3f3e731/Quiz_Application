import React, { useRef } from 'react'
import { Link } from 'react-router-dom';
import quizLogo from '../assets/quick_quiz.png';
import { useDispatch } from 'react-redux';
import { setUserId } from '../redux/result_reducer';

export default function Main() {
    const inputRef = useRef(null);
    const dispatch = useDispatch();
    function startQuiz() {
        if (inputRef.current?.value) {
            dispatch(setUserId(inputRef.current?.value));
        }
    }
    return (
        <div className='container'>
            {/* IMAGE HEADING */}
            <div className="card">
                <img src={quizLogo} alt="Quiz App" className="logo" />

                <ol>
                    <li>You will be asked 10 questions one after another.</li>
                    <li>10 points is awarded for the correct answer.</li>
                    <li>Each question has three options. You can choose only one option.</li>
                    <li>You can review and change answers before the quiz finishes.</li>
                    <li>The result will be declared at the end of the quiz.</li>
                </ol>

                <form id='form'>
                    <input ref={inputRef} className='userid' type="text" placeholder='Username*' />
                </form>

                <div className='start'>
                    <Link className='btn' to={'quiz'} onClick={startQuiz}>Start Quiz</Link>
                </div>
            </div>
        </div>


    )
}
