import React, { useState } from 'react';
import "./Quiz.css";
import { data } from '../../assets/data';

export const Quiz = () => {
    let [index, setIndex] = useState(0);
    let [question, setQuestion] = useState(data[index]);
    let [lock, setLock] = useState(false);
    let [score, setScore] = useState(0);
    let [result, setResult] = useState(false);

    const checkAns = (e, ans) => {
        if (!lock) {
            if (question.ans === ans) {
                e.target.classList.add("Correct");
                setScore(score + 1); // ✅ increase score
            } else {
                e.target.classList.add("Wrong");
            }
            setLock(true);
        }
    };

    const nextQuestion = () => {
        if (lock) {
            if (index + 1 < data.length) {
                setIndex(index + 1);
                setQuestion(data[index + 1]);
                setLock(false);

                // Reset options
                let options = document.querySelectorAll("li");
                options.forEach((opt) => {
                    opt.classList.remove("Correct");
                    opt.classList.remove("Wrong");
                });
            } else {
                setResult(true); // ✅ show result screen
            }
        } else {
            alert("Please select an answer before proceeding!");
        }
    };

    const resetQuiz = () => {
        setIndex(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
    };

    return (
        <div className='container'>
            <h1>Quiz App</h1>
            <hr />

            {result ? (
                <div className="result">
                    <h2>🎉 Quiz Completed!</h2>
                    <p>You scored <b>{score}</b> out of <b>{data.length}</b></p>
                    <button onClick={resetQuiz}>Restart Quiz</button>
                </div>
            ) : (
                <>
                    <h2>{index + 1}. {question.question}</h2>
                    <ul>
                        <li onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
                        <li onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
                        <li onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
                        <li onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
                    </ul>
                    <button onClick={nextQuestion}>Next</button>
                    <div className="index">
                        {index + 1} of {data.length} Questions
                    </div>
                </>
            )}
        </div>
    );
};

export default Quiz;
