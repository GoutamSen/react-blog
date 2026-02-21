import { useState } from "react";

function MultipleConditions1() {
    const [value, setValue] = useState(0);

    return (
        <div>
            <h1>MultipleConditions1</h1>
            {
                value == 0 ? <h1>Condition0</h1> :
                    value == 1 ? <h1>Condition1</h1> :
                        value == 2 ? <h1>Condition2</h1> :
                            value == 3 ? <h1>Condition3</h1> :
                                value == 4 ? <h1>Condition4</h1> :
                                    value == 5 ? <h1>Condition5</h1> :null

            }

            <button onClick={()=>setValue(value+1)}>Condition</button>
        </div>
    )
}

export default MultipleConditions1