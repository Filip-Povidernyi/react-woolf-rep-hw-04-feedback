import css from "./style.module.css";
import Statistics from "components/Statistics/Statistics";
import FeedbackOptions from "components/FeedbackOptions/FeedbackOptions";
import Section from "components/Section/Section";



const Feedback = ({feedback, countTotal, countPositive, handleClick }) => {

    const { good, neutral, bad } = feedback;
    const options = Object.keys(feedback);

    return (
        <div className={css.feedback}>
            <Section title="Please leave feedback">
                <FeedbackOptions options={options} onLeaveFeedback={handleClick} />
            </Section>
            <Section title="Statistics">
                <Statistics
                    good={good}
                    neutral={neutral}
                    bad={bad}
                    total={countTotal}
                    positivePercentage={countPositive}
                />
            </Section>
        </div>
    );
};


export default Feedback;