function UserComponent({users}){
    return(
        <div>
            <h3>{users.name}</h3>
             <h3>{users.age}</h3>
              <h3>{users.email}</h3>
               <h3>{users.address}</h3>
        </div>
    )
}

export function UserProfile(){
    return(
        <div>
            <h1>User Profile</h1>
        </div>
    )
}

export function Setting(){
    return(
        <div>
            <h1>User Setting</h1>
        </div>
    )
}
export default UserComponent;

export const UserKey="dj67#$%";