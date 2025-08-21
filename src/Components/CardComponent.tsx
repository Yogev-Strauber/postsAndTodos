import type { Address, Todo, User } from "../utils/custom-types";
import { useState, useEffect } from 'react';
import MiniCard from "./MiniCardComponent";
import styles from '../styles/card.module.scss';
import buttonStyles from '../styles/buttons.module.scss';


interface CardProps {
    userData: User;
    todos: Array<Todo | undefined>
    removeUser: (userId: number) => Promise<void>;
    updateUser: (userId: number, newData: User) => Promise<void>;
    triggerPostsAndTodos: (userId: number) => void;
    selectedId: number;
}

const Card = ({ userData, todos, removeUser, updateUser, triggerPostsAndTodos, selectedId }: CardProps) => {

    const [isMiniCardOn, setIsMiniCardOn] = useState(false);
    const [name, setName] = useState<string>(userData.name);
    const [email, setEmail] = useState<string>(userData.email);
    const [address, setAddress] = useState<Address>(userData.address);
    const [isOtherDataAvilable, setOtherDataAviable] = useState<boolean>(true);

    useEffect(() => {
        if (
            address.street.length === 0
            &&
            address.city.length === 0

            &&
            address.zipcode.length === 0
        ) {
            setOtherDataAviable(false);
        }

    }, []);

    const deleteUser = async () => removeUser(userData.id)

    const update = async () => {

        const newData = { ...userData, name, email, address }

        await updateUser(userData.id, newData);
    }

    const ShowPostsAndTodos = () => {
        triggerPostsAndTodos(userData.id);
    }


    return (
        <div className={
            `${styles.cardComponent} ${(todos.length !== 0 && todos?.every(t => t?.completed)) ? styles.green : styles.red}
             ${userData.id === selectedId ? styles.selected : ''}`
        }>

            <span onClick={() => { ShowPostsAndTodos() }}>
                ID: {userData.id}
            </span>
            <br /> <br />
            Name: <input type="text" value={name} onChange={e => setName(e.target.value)} /> <br /> <br />
            Email: <input type="email" value={email} onChange={e => setEmail(e.target.value)} /> <br /> <br />
            {
                isMiniCardOn && <MiniCard
                    address={userData.address}
                    onClick2Remove={() => { setIsMiniCardOn(false) }}
                    onAddressChange={(newAddress) => setAddress(newAddress)} />
            }
            <div className={buttonStyles.buttonsContainer}>
                <div className={buttonStyles.left}>

                    {
                        isOtherDataAvilable &&
                        <input className={`${buttonStyles.btn} ${buttonStyles.otherDataBtn}`} type="button" onMouseEnter={() => setIsMiniCardOn(true)} value="Other Data" />
                    }

                </div>

                <div className={buttonStyles.right}>
                    <input className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`} type="button" onClick={update} value="Update" />
                    <input className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`} type="button" onClick={deleteUser} value="Delete" />
                </div>
            </div>
        </div >)
}

export default Card;