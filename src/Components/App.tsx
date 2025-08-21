import { useEffect, useState, useMemo } from "react";
import userUtils from "../utils/DAL/users.ts";
import postsUtils from "../utils/DAL/posts.ts";
import todosUtils from "../utils/DAL/todos.ts";
import type { User, Post, Todo } from "../utils/custom-types.ts";
import Card from "./CardComponent.tsx";
import { ascendingOrderFunction, filterUsers } from "../utils/helpers.tsx";
import SearchBox from "./SearchBoxComponent.tsx";
import styles from '../styles/App.module.scss';
import buttonStyles from '../styles/buttons.module.scss'
import Loader from "./LoaderComponent.tsx";
import Todos from "./TodosComponent.tsx";
import Posts from './postsComponent.tsx'
import NewUser from "./NewUserComponent.tsx";

function App() {
  const [searchText, setSearchText] = useState('');
  const [users, setUsers] = useState<Array<User>>([]);
  const [posts, setPosts] = useState<Array<Post>>([]);
  const [todos, setTodos] = useState<Array<Todo>>([]);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(-1);
  const [newUserOn, setNewUserOn] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      const usersData = await userUtils.getAllUsers();
      const postsData = await postsUtils.getAllPosts();
      const todosData = await todosUtils.getAllTodos();

      const orderedUsers = usersData.sort(ascendingOrderFunction);
      setUsers(orderedUsers);
      setPosts(postsData);
      setTodos(todosData);
    };

    fetchData();
  }, []);

  const filteredUsers = useMemo(() => {
    return filterUsers(users, searchText);
  }, [users, searchText]);

  const removeUser = async (userId: number) => {
    try {
      setLoading(true);

      await userUtils.deleteUser(userId);
      const newUsers = users.filter(user => user.id !== userId);
      setUsers(newUsers);

      // Remove related posts and todos
      const newPosts = posts.filter(post => post.userId !== userId);
      const newTodos = todos.filter(todo => todo.userId !== userId);

      setPosts(newPosts);
      setTodos(newTodos);
      setSelectedId(-1);

      setLoading(false);
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  }

  const updateUser = async (userId: number, newData: User) => {
    try {
      setLoading(true);
      const updatedUsers = users.map(user =>
        user.id === userId ? { ...user, ...newData } : user
      );
      setUsers(updatedUsers);

      await userUtils.updateUser(userId, newData);
      setLoading(false);
    } catch (error) {
      console.error('Failed to update user:', error);
    }
  }

  const triggerPostsAndTodos = (userId: number) => {
    setSelectedId(userId);
  }

  const handleTaskCompleted = async (taskId: number) => {
    try {
      setLoading(true);

      await todosUtils.updateIsCompleted(taskId, { completed: true });
      const todoToUpdate = todos.find(t => t.id === taskId);
      if (todoToUpdate) {
        const updatedTodos = todos.map(todo =>
          todo.id === taskId ? { ...todo, completed: true } : todo
        );
        setTodos(updatedTodos);
      }

      setLoading(false);
    } catch (error) {
      console.error(error);
    }
  }

  const handleAddNewTodo = async (title: string, userId: number) => {
    const newTodo = {
      userId,
      id: todos.length + 1,
      title,
      completed: false
    }

    try {
      setLoading(true);
      const res = await todosUtils.addTodo(newTodo);
      console.log(res);
      console.log('%cid will always be fixed since this is the API default behavior', 'color: red; background: yellow; font-size: 16px;');
      setTodos([...todos, newTodo]);
      setLoading(false);
    } catch (error) {

      console.error(error);
    }

  }

  const handleAddNewPost = async (title: string, body: string, userId: number) => {
    const newPost = {
      userId,
      id: posts.length + 1,
      title,
      body
    }

    try {
      setLoading(true);
      const res = await postsUtils.addNewPost(newPost)
      console.log(res);
      console.log('%cid will always be fixed since this is the API default behavior', 'color: red; background: yellow; font-size: 16px;');
      setPosts([...posts, newPost]);
      setLoading(false);
    } catch (error) {

      console.error(error);
    }
  }

  const addNewUser = async (name: string, email: string) => {

    const newUser = {
      id: users.length + 1,
      name,
      username: '',
      email,
      address: {
        street: '',
        suite: '',
        city: '',
        zipcode: '',
        geo: {
          lat: '',
          lng: ''
        }
      },
      phone: '',
      website: '',
      company: {
        name: '',
        catchPhrase: '',
        bs: ''
      },
      posts: [],
      todos: []
    }

    try {
      setLoading(true);
      const res = await userUtils.addNewUser(newUser);
      console.log(res);
      console.log('%cid will always be fixed since this is the API default behavior', 'color: red; background: yellow; font-size: 16px;');
      setUsers([...users, newUser]);
      setNewUserOn(false);
      setLoading(false);
    } catch (error) {

      console.error(error);
    }
  }

  return (

    <div className={styles.app}>
      {
        loading && <Loader />
      }
      <div className={styles.usersContainer}>

        <div className={styles.mainControllersContainer}>
          <span></span>
          <SearchBox onTextBoxChange={(value: string) => { setSearchText(value) }} />
          <button onClick={() => setNewUserOn(!newUserOn)} className={`${buttonStyles.smallBtn} ${buttonStyles.yellowBackground} ${buttonStyles.greenBorder}`}>Add</button>
        </div>
        {
          filteredUsers.map((u: User) =>
            <Card
              key={u.id}
              userData={u}
              removeUser={removeUser}
              updateUser={updateUser}
              todos={todos.filter(t => t.userId === u.id)}
              triggerPostsAndTodos={triggerPostsAndTodos}
              selectedId={selectedId}
            />)
        }
      </div>
      <div className={styles.postAndTodosContainer}>
        {
          newUserOn ?
            <NewUser handleCancel={() => { setNewUserOn(false) }} handleAddNewUser={addNewUser} />
            :
            <>
              {
                selectedId !== -1 &&
                <>
                  <Todos userId={selectedId} todos={todos.filter(todo => todo.userId === selectedId)} markTaskCompleted={handleTaskCompleted} addNewTodo={handleAddNewTodo} />
                  <Posts userId={selectedId} posts={posts.filter(post => post.userId === selectedId)} addNewPost={handleAddNewPost} />
                </>
              }
            </>
        }
      </div>
    </div>
  )
}


export default App;
