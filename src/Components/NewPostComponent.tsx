import { useEffect, useState } from 'react';
import styles from '../styles/TodoAndPosts.module.scss';
import buttonStyles from '../styles/buttons.module.scss';


interface newPostProps {
    userId: number;
    cancel: () => void;
    addNewPost: (title: string, body: string, userId: number) => void
}


const newPost = ({ userId, cancel, addNewPost }: newPostProps) => {
    const [post, setPost] = useState({ title: '', body: '' });

    useEffect(() => setPost({ title: '', body: '' }), [])

    return <>
        <h3>New Post - User {userId}</h3>
        <div className={styles.newPostContainer}>
            <div className={styles.fieldRow}>
                Title: <input type="text" onChange={e => setPost({ ...post, title: e.target.value })} value={post.title} />
            </div>
            <div className={styles.fieldRow}>
                Body: <textarea onChange={e => setPost({ ...post, body: e.target.value })} value={post.body} className={styles.bodyInput}/>
            </div>
            <div className={buttonStyles.newPostbuttonsContainer}>
                <button className={`${buttonStyles.smallBtn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`} onClick={cancel}>Cancel</button>
                <button className={`${buttonStyles.smallBtn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`} onClick={() => addNewPost(post.title, post.body, userId)}>Add</button>
            </div>

        </div>


    </>

}

export default newPost;