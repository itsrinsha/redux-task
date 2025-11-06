  import {useSelectore,useDispatch} from'@reduxjs/toolkit'
import { addTodo, deleteTodo } from './todoSlice'

function TodoList(){
  

const[text,setText]=useState('')
const todos = useSelectore(state.todos.todos)
const dispatch = useDispatch()

const handleAdd=()=>{
    if(text.trim){
        dispatch(addTodo(text))
        setText('')
    }
}
return(
    <div>
        <input value={text}
        placeholder='enter text'
        onChange={e=>setText(e.target.value)} />

        <button onClick={handleAdd}>add</button>
        <ul>
            {todos.map((todo)=>{
                <li>
                    {todo.text}
                    <button onClick={()=>dispatch(deleteTodo(todo.id))}>delete</button>
                </li>
            })}
        </ul>
    </div>
)
}

export default TodoList