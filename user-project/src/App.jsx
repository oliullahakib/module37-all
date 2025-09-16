import { Suspense } from 'react'
import UserCard from './components/userCard'
const userDataPromiss = fetch("https://jsonplaceholder.typicode.com/users").then((res)=>res.json())

function App() {
  return (
    <>
    <Suspense fallback={"loding..."}>
     <UserCard userDataPromiss ={userDataPromiss}/>
    </Suspense>
    </>
  )
}

export default App
