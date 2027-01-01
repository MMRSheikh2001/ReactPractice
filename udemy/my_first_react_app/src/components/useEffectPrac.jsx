import { useEffect, useState } from "react";


export default function UseEffectPrac() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        document.title = `Clicked ${count} times`;

    }, [count]);

    return (
        <div>
            <button onClick={() => {
                setCount((prev) => {
                    return prev + 1;
                })
            }}>UP COUNT</button><br />
            <h1>{count}</h1>
        </div>
    );




}