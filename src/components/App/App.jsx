import Feedback from "../Feedback/Feedback";
import {useState} from "react";


export const App = () => {

  const [feedback, setFeedback] = useState({
    good: 0,
    neutral: 0,
    bad: 0
  });

  const countTotalFeedback = () => {
        const { good, neutral, bad } = feedback;
        return good + neutral + bad;
    };

  const countPositiveFeedbackPercentage = () => {

        return Math.ceil(100 * feedback.good / countTotalFeedback());
    };

  const handleClick = (evt) => {
        const { name } = evt.target;
        setFeedback(prevFeedback => ({...prevFeedback, [name]: prevFeedback[name]+1}))
    };

  return (
    <>
      <Feedback
        feedback={feedback}
        countTotal={countTotalFeedback}
        countPositive={countPositiveFeedbackPercentage}
        handleClick={handleClick}
      />
    </>
  );
};
