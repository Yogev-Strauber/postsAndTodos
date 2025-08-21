import type { Todo } from "../utils/custom-types";
import TodoItem from "./TodoComponent";
import styles from '../styles/TodoAndPosts.module.scss';
import buttonStyles from '../styles/buttons.module.scss';
import NewTodo from "./NewTodoComponent";
import { useState } from "react";

interface TodosComponentProps {
    userId: number;
    todos: Array<Todo | undefined>;
    markTaskCompleted: (taskId: number) => void;
    addNewTodo: (title: string, userId: number) => void;

}

const Todos = ({ userId, todos, markTaskCompleted, addNewTodo }: TodosComponentProps) => {

    const [isShowTodos, setIsShowTodos] = useState(true);

    const handleAddNewTodo = (title: string) => {
        addNewTodo(title, userId);
        setIsShowTodos(true);
    }

    const handleMarkCompleted = (taskId: number) => {
        markTaskCompleted(taskId);
    }

    const flipAppearance = () => {
        setIsShowTodos(false);
    }

    return (
        isShowTodos ? <>
            <div className={styles.todosHeader}>
                <h3>Todos - User {userId}</h3>
                <button onClick={flipAppearance} className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Add</button>
            </div>
            <div className={styles.todosSection}>
                {
                    todos.map(todo => (
                        <TodoItem key={todo?.id} todo={todo} markTaskCompleted={handleMarkCompleted} />
                    ))
                }
            </div>
        </>
            :
            <NewTodo userId={userId} cancel={() => { setIsShowTodos(true) }} addNewTodo={handleAddNewTodo} />

    );
};

export default Todos; 