import React, { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "Cili lojtar ka fituar me shume topa te arte?",
    options: [
      "Cristiano Ronaldo",
      "Lionel Messi",
      "Neymar",
      "Kylian Mbappe",
    ],
    answer: "Lionel Messi",
  },

  {
    question: "Cili eshte klubi me me shume tituj te fituar ne Angli?",
    options: [
      "Liverpool",
      "Manchester United",
      "Arsenal",
      "Chelsea",
    ],
    answer: "Manchester United",
  },

  {
    question:
      "Cili eshte lojtari qe ka shenuar me shume gola ne nje sezon te Liges se Kampioneve?",
    options: [
      "Cristiano Ronaldo",
      "Lionel Messi",
      "Robert Lewandowski",
      "Raul",
    ],
    answer: "Cristiano Ronaldo",
  },

  {
    question:
      "Cili lojtar ka shenuar me shume gola per kombetaren e Brazilit?",
    options: ["Pele", "Ronaldo", "Neymar", "Romario"],
    answer: "Neymar",
  },

  {
    question: "Cili ekip ka fituar me shume Champions League?",
    options: [
      "Barcelona",
      "Manchester United",
      "Real Madrid",
      "Bayern Munich",
    ],
    answer: "Real Madrid",
  },

  {
    question:
      "Kush eshte golashenuesi me i mire ne historine e futbollit?",
    options: [
      "Cristiano Ronaldo",
      "Lionel Messi",
      "Pele",
      "Maradona",
    ],
    answer: "Cristiano Ronaldo",
  },

  {
    question: "Cili shtet e fitoi Kupen e Botes 2018?",
    options: ["Argjentina", "Franca", "Gjermania", "Brazili"],
    answer: "Franca",
  },

  {
    question: "Ne cilin klub luajti Ronaldinho ne kulmin e karrieres?",
    options: ["Chelsea", "Barcelona", "Milan", "PSG"],
    answer: "Barcelona",
  },

  {
    question: "Sa lojtare ka nje ekip ne fushe?",
    options: ["9", "10", "11", "12"],
    answer: "11",
  },

  {
    question: "Kush njihet si 'Mbret i Futbollit'?",
    options: ["Pele", "Messi", "Ronaldo", "Zidane"],
    answer: "Pele",
  },

  {
    question: "Cili klub anglez njihet si The Reds?",
    options: ["Arsenal", "Liverpool", "Chelsea", "Tottenham"],
    answer: "Liverpool",
  },

  {
    question: "Kush e fitoi Topin e Arte ne vitin 2023  222?",
    options: [
      "Erling Haaland",
      "Kylian Mbappe",
      "Lionel Messi",
      "Kevin De Bruyne",
    ],
    answer: "Lionel Messi",
  },

  {
    question: "Cili lojtar eshte i njohur me nofken CR7?",
    options: [
      "Cristiano Ronaldo",
      "Messi",
      "Neymar",
      "Modric",
    ],
    answer: "Cristiano Ronaldo",
  },

  {
    question: "Cili shtet ka fituar me se shumti Kupa te Botes?",
    options: ["Argjentina", "Gjermania", "Italia", "Brazili"],
    answer: "Brazili",
  },
];

const App = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedAnswer) => {
    if (selectedAnswer === questions[currentQuestion].answer) {
      setScore((prevScore) => prevScore + 1);
    }

    setCurrentQuestion((prevQuestion) => prevQuestion + 1);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
  };

  if (currentQuestion >= questions.length) {
    return (
      <div className="quiz-container">
        <h1 className="quiz-title">Futboll Quiz</h1>

        <div className="quiz-card quiz-finish-card">
          <h2 className="quiz-finish-title">
            Quiz-i ka perfunduar!
          </h2>

          <p className="quiz-result">
            Rezultati: {score} / {questions.length}
          </p>

          <button className="quiz-option" onClick={restartQuiz}>
            Rifillo Quiz-in
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Futboll Quiz</h1>

      <div className="quiz-card">
        <h2 className="quiz-question">
          {questions[currentQuestion].question}
        </h2>

        <div className="quiz-options">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              className="quiz-option"
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <p className="quiz-progress">
          Pyetja {currentQuestion + 1} nga {questions.length}
        </p>
      </div>
    </div>
  );
};

export default App;