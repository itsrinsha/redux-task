

initialState ={
    value:0
}

const counterSlice=createSlice({
    name:'counter',
    initialState,
    reducers:{
        increament:state=>{state.value+1},
        decreament:state=>{state.value-1},
        reset:state=>{state.value=0}
    }
})