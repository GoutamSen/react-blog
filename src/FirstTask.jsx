const name = "Goutam";
const photoUrl = "https://www.wallpics.net/wp-content/uploads/2018/01/Dog-HD-scaled.jpg";

function FirstTask() {
    return (
        <div>
            <h1>Name : {name}</h1>
            <Image></Image>
            <Summer></Summer>
            <button onClick={() => alert("Invalid Credentials : ")}>Click</button>
        </div>
    )
}
export function Image() {
    return <img src={photoUrl} alt="Dog" width="300" />
}

export function Summer() {
    return (
        <div>
            <ul>
                <li>Event new Traffic Light</li>
                <li>Event new Traffic Light</li>
                <li>Event new Traffic Light</li>

            </ul>

        </div>
    )
}
export default FirstTask;