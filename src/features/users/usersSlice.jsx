import { createAsyncThunk } from "@reduxjs/toolkit"

const fetchUsers = createAsyncThunk('user/fetchUsers',async()=>{
    const responce = await fetch('')
    return responce.json()
})

const userSlice=createSlice({
    name:'users',
    initialState:{
        users:[],
        loading:false,
        error:null
    },

    extraReducer:builder=>{
        builder
        .addCase(fetchUsers.pending,state=>{
            state.loading=true

        })
        .addCase(fetchUsers.fulfilled,state=>{
            state.loading=false
            state.user=action.payload
        })
        .addCase(fetchUsers.rejected,state=>{
            state.loading=false
            state.error=action.error.message
        })

    }
})

export default userSlice.reducer







