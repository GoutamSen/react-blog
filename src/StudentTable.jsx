import User from "./User";
import UserComponent from "./UserComponent";

function StudentTable() {
    const userObject = [
        {
            name: "Goutam",
            email: "sengoutam",
            age: "24",
            address: "Village Surpala"
        },
        {
            name: "Vikram",
            email: "vikram@gmail.com",
            age: "24",
            address: "Hyderabad"
        },
        {
            name: "vicky",
            email: "vikcy@gmail.com",
            age: "24",
            address: "Khargone"
        },
        {
            name: "Harish",
            email: "harish@gmail.com",
            age: "24",
            address: "Indore"
        }
    ]
    return <div>
        <h1>
            Student Table
        </h1>
        <h2 style={{ color: "red" }}>Static Data</h2>
        <table border="1">
            <thead>
                <td><b>ID</b></td>
                <td><b>NAME</b></td>
                <td><b>EMAIL</b></td>
                <td><b>ADDRESS</b></td>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>Goutam</td>
                    <td>sengoutam@gmail.com</td>
                    <td>Village Surpala</td>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Goutam</td>
                    <td>sengoutam@gmail.com</td>
                    <td>Village Surpala</td>
                </tr>
                <tr>
                    <td>1</td>
                    <td>Goutam</td>
                    <td>sengoutam@gmail.com</td>
                    <td>Village Surpala</td>
                </tr>
            </tbody>
        </table>

        <br></br>
        <h2 style={{ color: "green" }}>Dynamic Data</h2>
        <table border="1">
            <thead>
                <td><b>NAME</b></td>
                <td><b>AGE</b></td>
                <td><b>EMAIL</b></td>
                <td><b>ADDRESS</b></td>
            </thead>
            {/* <tbody>
                {
                    userObject.map((user)=>(
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                            <td>{user.email}</td>
                            <td>{user.address}</td>
                        </tr>
                    ))
                }
            </tbody> */}
            <tbody>
                {userObject.map((user)=>(
                   <UserComponent users={user}></UserComponent>
                ))}
            </tbody>
        </table>

    </div>
}

export default StudentTable;