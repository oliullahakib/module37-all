import { use } from "react"
import UserInfo from "./UserInfo"
export default function UserCard({userDataPromiss}) {
    let userData = use(userDataPromiss)
    return (
        <>
          {userData.map(user => <UserInfo key={user.id} user ={user}/>)}
        </>
         
    )
}
