import type { Post } from '../custom-types';
import utils from './general'

//constants:
const posts = 'https://jsonplaceholder.typicode.com/posts';

const getAllPosts = async (userId: number | null = null): Promise<Array<Post>> => {
    let url = posts;
    if (userId)
        url += `?userId=${userId}`
    const allPosts = await utils.getAll(url);
    const data: Array<Post> = allPosts.data;

    return data;
}

const addNewPost = async (newPost: Post): Promise<Post> => {
    const url = posts;
    const result = await utils.create(url, newPost);
    const responceData: Post = result.data;

    return responceData;
}


const postsUtils = { getAllPosts, addNewPost }
export default postsUtils;