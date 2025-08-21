import type { Todo } from "../utils/custom-types";
import styles from '../styles/TodoAndPosts.module.scss';
import buttonStyles from '../styles/buttons.module.scss';


interface TodoItemProps {
    todo: Todo | undefined;
    markTaskCompleted: (taskId: number) => void
}

const TodoItem = ({ todo, markTaskCompleted }: TodoItemProps) => {

    const handleMarkCompleted = () => {
        markTaskCompleted(todo?.id || -1);
    }

    return (
        <div className={styles.todoItem}>
            <h4>Title: {todo?.title}</h4>

            <div className={styles.todoStatus}>
                <p>Completed: {todo?.completed ? 'True' : 'False'}</p>
                {!todo?.completed &&
                    <button
                        onClick={handleMarkCompleted}
                        className=
                        {`
                    ${buttonStyles.btn}
                    ${buttonStyles.wider}
                    ${buttonStyles.yellowBackground}
                    ${buttonStyles.greenBorder}`}
                    >
                        Mark Completed
                    </button>}
            </div>

        </div>
    );
};

export default TodoItem; 