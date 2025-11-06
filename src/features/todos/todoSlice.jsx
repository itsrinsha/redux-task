import createSlice from '@reduxjs/toolkit'


const initialState ={
  todos :[]
}

const todoSlice =createSlice({
  name:'todos',
  initialState,
  reducers:{
    addTodo:(action,state=>{
      const newTodo ={
        id:Date.now(),
        text:action.payload,
        compleated:false
      }

      state.todos.push(newTodo)
    }),
    deleteTodo:(action,state=>{
      state.todos=state.todos.filter(todo=>todo.id !== action.payload)
    }),
    editTodo:(action,state=>{
      const {id,newText}= action.payload
      const todo = state.todos.find(todo=>todo.id==id)
      if(todo){
        todo.text=newTodo
      }
    })
  }
})
export const {addTodo,deleteTodo,editTodo} = todoSlice.actions
export default todoSlice.reducers








