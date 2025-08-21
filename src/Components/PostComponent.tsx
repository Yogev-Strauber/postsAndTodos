import type { Post } from "../utils/custom-types";
import styles from '../styles/TodoAndPosts.module.scss';

interface PostItemProps {
    post: Post;
}

const PostItem = ({ post }: PostItemProps) => {
    return (
        <div className={styles.postItem}>
            <b>Title:</b> <span>{post.title}</span> 
            
            <br /> <br />
            
            <b>Body: </b><span>{post.body}</span>
        </div>
    );
};

export default PostItem;
