import { useState } from "react";

function MultiCondition() {
    const [status, setStatus] = useState("loading");

    let content;

    if (status === "loading") {
        content = <h2>Loading...</h2>;
    } else if (status === "success") {
        content = <h2>Data Loaded...</h2>;
    } else if (status === "error") {
        content = <h2>Error Occurred</h2>;
    } else {
        content = <h2>Unknown State</h2>;
    }

    return (
        <div>
            <h1>Multiple Conditions</h1>
            {content}
        </div>
    );
}

export default MultiCondition;
