import React, { useState, useRef, useEffect } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lock, setLock] = useState(false);
  const [quizEnd, setQuizEnd] = useState(false);
  const [question, setQuestion] = useState(data[0]); // Start with the first question

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);
  const option_array = [option1, option2, option3, option4];

  // Use useEffect to update the question when index changes
  useEffect(() => {
    if (index < data.length) {
      setQuestion(data[index]);
    } else {
      setQuizEnd(true);
    }
  }, [index]);

  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  };

  const next = () => {
    if (lock) {
      if (index + 1 < data.length) {
        setIndex((prev) => prev + 1);
        setLock(false);

        // Reset option colors
        option_array.forEach((option) => {
          option.current.classList.remove("correct", "wrong");
        });
      } else {
        setQuizEnd(true);
      }
    }
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {quizEnd ? (
        <div className="result">
          <h2>Quiz Completed!</h2>
          <h3>Your Score: {score} / {data.length}</h3>
        </div>
      ) : (
        <>
          <h2>{index + 1}. {question.question}</h2>
          <ul>
            <li ref={option1} onClick={(e) => checkAns(e, 1)}>{question.option1}</li>
            <li ref={option2} onClick={(e) => checkAns(e, 2)}>{question.option2}</li>
            <li ref={option3} onClick={(e) => checkAns(e, 3)}>{question.option3}</li>
            <li ref={option4} onClick={(e) => checkAns(e, 4)}>{question.option4}</li>
          </ul>
          <button onClick={next}>NEXT</button>
          <div className="index">{index + 1} of {data.length} Questions</div>
        </>
      )}
    </div>
  );
};

export default Quiz;
