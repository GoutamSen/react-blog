function Props({user}){
    return(
        <div>
            <h1>NAME : {user.name}</h1>
            <h1>SERNAME : {user.sername}</h1>
            <h1>EMAIL : {user.email}</h1>
            <h1>ADDRESS : {user.address}</h1>
        </div>
    )
}

export default Props;