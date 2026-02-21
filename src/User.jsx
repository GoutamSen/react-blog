import { useState } from "react";

function User() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show,setShow]=useState(false);
   

    return <div>
        <h1>Get Input Fields</h1>
        <input type="text" placeholder="Enter UserName : " value={name} onChange={(event) => setName(event.target.value)} />
        <br></br>
        <input type="email" placeholder="Enter UserEmail : " value={email} onChange={(event) => setEmail(event.target.value)} />
        <br></br>
        <input type="password" placeholder="Enter UserPassword : " value={password} onChange={(event) => (setPassword(event.target.value))} />
        <button onClick={()=>setShow(true)}>Show</button>
        {
            show&&<div>
                <h3>Name : {name}</h3>
                <h3>Email : {email}</h3>
                <h3>Password : {password}</h3>
            </div>
        }
    </div>

}

export default User;