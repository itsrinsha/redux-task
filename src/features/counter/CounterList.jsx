
function counter(){
  const count=useSelectors(state.count.value)
  const dispatch = useDispatch()

  return(
    <div>
      <h2>{count}</h2>
      <button onClick={()=>dispatch(increament())}>+</button>
      <button onClick={()=>{dispatch(decreament())}}>-</button>
      <button onClick={()=>{dispatch(reset())}}>reset</button>
    </div>
  )
}

export default CounterList;