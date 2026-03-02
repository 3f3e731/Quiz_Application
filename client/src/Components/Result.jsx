import React from 'react';
import quizLogo from '../assets/quick_quiz.png';
import { useNavigate } from 'react-router-dom';
import ResultTable from './ResultTable';
import { attempts_Number, earnPoints_Number, flagResult } from '../helper/helper';

/* Redux */
import { resetAllAction } from '../redux/question_reducer';
import { resetResultAction } from '../redux/result_reducer';
import { useDispatch, useSelector } from 'react-redux';

import { usePublishResult } from '../hooks/PushAnswer';

export default function Main() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        questions: { queue, answers },
        result: { result, userId }
    } = useSelector(state => state);

    console.log("Queue:", queue);
    console.log("Answers:", answers);
    console.log("User Result:", result);

    const attempts = attempts_Number(result);
    const totalPoints = queue.length * 10;
    const earnPoints = earnPoints_Number(result, answers, 10);
    const flag = flagResult(totalPoints, earnPoints);

    const publishResult = usePublishResult();

    // ✅ Save result only
    const handleSave = async () => {
        await publishResult({
            result,
            username: userId,
            attempts,
            points: earnPoints,
            achieved: flag ? "Passed" : "Failed"
        });
    };

    // ✅ Proper restart
    const handleRestart = () => {

        dispatch(resetAllAction());
        dispatch(resetResultAction());

        navigate('/'); // navigate AFTER reset
    };

    return (
        <div className="result-center">

            <div className="result-card">

                <img src={quizLogo} alt="Quiz_App" className="result-logo" />

                <div className="result-info">

                    <div className="info-row">
                        <span>Username</span>
                        <span className='bold'>{userId}</span>
                    </div>

                    <div className="info-row">
                        <span>Total Points</span>
                        <span className='bold'>{totalPoints}</span>
                    </div>

                    <div className="info-row">
                        <span>Total Questions</span>
                        <span className='bold'>{queue.length}</span>
                    </div>

                    <div className="info-row">
                        <span>Attempts</span>
                        <span className='bold'>{attempts}</span>
                    </div>

                    <div className="info-row">
                        <span>Earned Points</span>
                        <span className='bold'>{earnPoints}</span>
                    </div>

                    <div className="info-row">
                        <span>Result</span>
                        <span
                            className='bold'
                            style={{ color: flag ? "#2aff95" : "#ff4d6d" }}
                        >
                            {flag ? "Passed 🎉" : "Failed ❌"}
                        </span>
                    </div>

                </div>

                <div className='result-buttons'>
                    <button className='btn' onClick={handleSave}>
                        Save Result
                    </button>

                    <button className='btn secondary' onClick={handleRestart}>
                        Restart
                    </button>
                </div>

                <div className="leaderboard">
                    <ResultTable />
                </div>

            </div>

        </div>
    );
}