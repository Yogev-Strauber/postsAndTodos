import utils from './general.ts'
import todosUtils from './todos.ts'
import postsUtils from './posts.ts';
import type { User } from '../custom-types.ts';
import { HttpStatusCode } from 'axios';

//constants:
const usersUrl = 'https://jsonplaceholder.typicode.com/users';

const getAllUsers = async (): Promise<Array<User>> => {
    const allUsers = await utils.getAll(usersUrl);
    const users: User[] = allUsers.data;

    return users;
}

const getUser = async (id: number): Promise<User> => {
    const users = await getAllUsers();
    const user = users.find((u: User) => u.id === id) || {} as User;

    return user;
}

const getUserFullData = async (userId: number): Promise<Partial<User>> => {

    const user: Partial<User> = {
        name: '',
        id: userId,
        username: '',
        email: '',
        todos: [],
        posts: []
    };

    const userData = await getUser(userId);

    user.name = userData.name
    user.email = userData.email

    const todos = await todosUtils.getAllTodos(userId)
    user.todos = todos.slice(0, 5);

    const posts = await postsUtils.getAllPosts(userId)
    user.posts = posts.slice(0, 5);

    return user;
}

const deleteUser = async (userId: number): Promise<boolean> => {

    const response = await utils._delete(`${usersUrl}/${userId}`);
    const result = response.status === HttpStatusCode.Ok;

    return result;

}

const updateUser = async (userId: number, newUserData: User): Promise<boolean> => {

    try {
        const response = await utils.update(`${usersUrl}/${userId}`, newUserData);
        const result = response.status === HttpStatusCode.Ok;

        return result;

    } catch (error) {

        console.error(error);
        return false;
    }

}

const addNewUser = async (newUser: User): Promise<User> => {
    const url = usersUrl;
    const result = await utils.create(url, newUser);
    const responceData: User = result.data

    return responceData;
}

const userUtils = { getUser, getUserFullData, getAllUsers, deleteUser, updateUser, addNewUser }

export default userUtils;