import { useEffect } from "react"
import { fetchUsers } from './usersSlice' 
import {useDispatch,useSelector} from 'react-redux'


function UserList(){
  const{loading,user,error}=useSelector(state.users)
  const dispatch =useDispatch()

  useEffect(()=>{
    dispatch(fetchUsers())
  },[dispatch])
  return(
    <div>
      {user.map(user=>{
        <li key={user.id}>{user.name}</li>
      })}
    </div>
  )
}

export default UserList;

