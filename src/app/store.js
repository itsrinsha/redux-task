

import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todos/todoSlice";
import userReducer from "../features/users/usersSlice";



export const store = configureStore({
  reducer:{
    todos:todoReducer,
    users:userReducer,
    
  }
})