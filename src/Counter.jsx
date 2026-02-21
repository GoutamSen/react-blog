import { useState } from "react";

const Counter = () => {

    const [count, setCount] = useState(0);

    function increaseCounter() {
        setCount(count + 1);
    }

    function decreaseCounter() {
        if (count > 0) {
            setCount(count - 1);
        }
    }

    return (
        <div>
            <h1>Counter Component</h1>
            <h2>{count}</h2>
            <button onClick={increaseCounter}>Increase Value</button>
            <button onClick={decreaseCounter}>Decrease Value</button>

        </div>
    )
}

export default Counter;