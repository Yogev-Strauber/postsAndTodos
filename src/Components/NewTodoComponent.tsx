import { useEffect, useState } from 'react';
import styles from '../styles/TodoAndPosts.module.scss';
import buttonStyles from '../styles/buttons.module.scss'

interface newTodoProps {
    userId: number;
    cancel: () => void;
    addNewTodo: (title: string, userId: number) => void
}

const NewTodo = ({ userId, cancel, addNewTodo }: newTodoProps) => {

    useEffect(() => setTitle('') , [])
    const [title, setTitle] = useState('');


    return <>
        <h3>New Todo - User {userId}</h3>
        <div className={styles.newTodoContainer}>
            <div className={styles.newTodoSection}>
                <label className={styles.label}>Title:</label> <input onChange={e => setTitle(e.target.value)} value={title} type="text" />
            </div>
            <div className={buttonStyles.buttonsContainer}>
                <div className={buttonStyles.NewTodoButtonsright}>
                    <button onClick={cancel} className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Cancel</button>
                    <button onClick={_ => addNewTodo(title, userId)} className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Add</button>
                </div>
            </div>
        </div>
    </>
}

export default NewTodo;