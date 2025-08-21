import type { Post } from '../utils/custom-types'
import styles from '../styles/TodoAndPosts.module.scss';
import buttonStyles from '../styles/buttons.module.scss';
import PostItem from './PostComponent';
import { useState } from 'react';
import NewPost from './NewPostComponent';

interface PostsComponentsProps {
    userId: number;
    posts: Array<Post>
    addNewPost: (title: string, body: string, userId: number) => void
}

const Posts = ({ userId, posts, addNewPost }: PostsComponentsProps) => {

    const [isShowPosts, setIsShowPosts] = useState(true);


    const handleAddNewPost = (title: string, body: string) => {
        addNewPost(title, body, userId);
        setIsShowPosts(true);

    }

    return isShowPosts ? <>
        <div className={styles.postHeader}>
            <h3>Posts - User {userId}</h3>
            <button className={`${buttonStyles.btn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`} onClick={() => { setIsShowPosts(false) }}>Add</button>
        </div>
        <div className={styles.postSection}>
            {
                posts.map(post => <PostItem key={post.id} post={post} />)
            }
        </div>

    </>
    :
    <NewPost userId={userId} cancel={() => { setIsShowPosts(true) }} addNewPost={handleAddNewPost} />

}

export default Posts;