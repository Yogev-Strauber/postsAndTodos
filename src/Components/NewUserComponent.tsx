import { useEffect, useState } from 'react';
import styles from '../styles/newUser.module.scss';
import buttonStyles from '../styles/buttons.module.scss'

const emptyUser: user = { name: '', email: '' };
interface user {
    name: string,
    email: string,
}

interface newUserProps {
    handleCancel: () => void,
    handleAddNewUser: (name: string, email: string) => void

}
const NewUser = ({ handleCancel, handleAddNewUser }: newUserProps) => {

    useEffect(() => setUser(emptyUser), [])
    const [user, setUser] = useState<user>(emptyUser);

    const cancel = () => {
        handleCancel();
    }

    const addNewUser = () => {

        handleAddNewUser(user.name, user.email);

    }

    return <>
        <div className={styles.newUserWrapper}>
            <h3>Add New User</h3>
            <div className={styles.newUserContainer}>

                Name: <input type="text" value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} /> <br /> <br />
                Email: <input type="text" value={user.email} onChange={e => setUser({ ...user, email: e.target.value })} /> <br /> <br />

                <div className={styles.newUserButtonContainer}>
                    <button onClick={cancel} className={`${buttonStyles.smallBtn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Cancel</button>
                    <button onClick={addNewUser} className={`${buttonStyles.smallBtn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Add</button>
                </div>
            </div>

        </div>
    </>
}

export default NewUser;

{/* 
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
*/}
