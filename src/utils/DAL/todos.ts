import { HttpStatusCode } from 'axios';
import type { Todo } from '../custom-types';
import utils from './general'

//constants:
const todos = 'https://jsonplaceholder.typicode.com/todos';

const getAllTodos = async (userId: number | null = null): Promise<Array<Todo>> => {
    let url = todos;
    if (userId)
        url += `?userId=${userId}`

    const allTodos = await utils.getAll(url);
    if (allTodos.status !== HttpStatusCode.Ok)
        throw new Error(`Failed to fetch todos`);

    const data: Array<Todo> = allTodos.data;

    return data;
}

const updateIsCompleted = async (todoId: number, newData: Partial<Todo>): Promise<Todo> => {
    const url = `${todos}/${todoId}`;
    const result = await utils.patch(url, newData)
    if (result.status !== HttpStatusCode.Ok)
        throw new Error(`Failed to updateIsCompleted`);
    const data: Todo = result.data;

    return data;
}

const addTodo = async (newTodo: Todo): Promise<Todo> => {
    const url = todos;
    const result = await utils.create(url, newTodo)
    const responceData: Todo = result.data;

    return responceData;
}

const todosUtils = { getAllTodos, updateIsCompleted, addTodo }
export default todosUtils;