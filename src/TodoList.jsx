import { useState } from "react";
// add key to every list item use uuid
import { v4 as uuidv4 } from 'uuid';

export default function TodoList(){
    let [todos, setTodos] = useState([{task: "Sample Task", id: uuidv4(), isDone: false}])    // all tasks array
    let [newTodo, setNewTodo] = useState("");   // new task thats to be added

    let addNewTask = () => {
        // setTodos([...todos, newTodo]);
        // setTodos([...todos, { task: newTodo, id: uuidv4() }]) // add new object now
        setTodos ((prevTodos) => {
            return [...prevTodos, { task: newTodo, id: uuidv4(), isDone:false }];
        });
        setNewTodo("");
    };

    let updateInput = (event) => {
        setNewTodo(event.target.value);  // update input bar;
    };

    let deleteTodo = (id) => {
        console.log(id);
        // console.log("Delte")
        //  hun apa filter use kraage
        setTodos(todos.filter((todo) => todo.id != id));
    }

    let upCaseAll = () => {
        setTodos((prev) => prev.map((todo) => {
            return {
                ...todo,
                task: todo.task.toUpperCase(),
            };
        }));
    }
    let upCaseOne = (id) => {
        setTodos((prev) => prev.map((todo) => {
            if(todo.id == id) {
                return {
                    ...todo,
                    task: todo.task.toUpperCase(),
                };
            } else return todo;
        }));
    }
    let markDone = (id) => {
        setTodos((prev) => prev.map((todo) => {
            if(todo.id == id){
                return {
                    ...todo,
                    isDone: true,
                }
            } else return todo;
        }))
    }
    let markDoneAll = () => {
        setTodos((prev)=> prev.map((todo)=>{
            return {
                ...todo,
                isDone:true,
            }
        }))
    }

    return (
        <div>
            <input type="text" placeholder="add Task"
                value={newTodo}
                onChange={updateInput}/>
            <button onClick={addNewTask}>add</button>
            <br /><br /><br /><br />

            <hr />
            <h4>Tasks</h4>
            <ul>
                {
                    todos.map((todo) => (
                        <li key={todo.id}> 
                            <span style={todo.isDone? {textDecorationLine: "line-through"} : {}}> 
                                {todo.task} </span>
                            <button onClick={() => deleteTodo(todo.id)}>delete</button> 
                            {/* jdo fun() nal parenthesis ande, o func nu call kerdenda, but callback nal func execute nhi hunda */}

                            <button onClick={() => upCaseOne(todo.id)}>UpperCase</button>
                            <button onClick={() => markDone(todo.id)}>Done</button>
                            
                        </li>
                    ))
                }
            </ul>
            <button onClick={upCaseAll}>upperCaseAll</button>
            <button onClick={markDoneAll}>Done all</button>
        </div>
    );
}