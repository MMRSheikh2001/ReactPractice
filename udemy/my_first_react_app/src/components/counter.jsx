import { useState } from "react";

export default function Counter() {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount((prev) => {
            return prev + 1;
        });
    }

    const decrement = () => {
        if (count == 0) {
            alert("Cant Decrement");
            return new Error("Can't Decrement under 0");
        }
        setCount((prev) => {
            return prev - 1;
        });
    }

    return (
        <div>
            <h1>Count : {count}</h1><br /><hr />
            <button onClick={increment}>Increment</button><br />
            <button onClick={decrement}>Decrement</button>
        </div>
    );







}