import css from "../Feedback/style.module.css"
import Button from "components/Button/Button";


const FeedbackOptions = ({ options, onLeaveFeedback }) => {
    return (
        <div className={css.buttonSet}>
            {options.map((option, idx) => (
                <Button key={idx} name={option} onLeaveFeedback={onLeaveFeedback} />
            ))}
        </div>
    )
};


export default FeedbackOptions;