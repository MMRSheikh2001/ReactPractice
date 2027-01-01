import { useReducer } from "react";

const stepReducer = (step, cmd) => {
    return (cmd === 'up' ? step + 1 : step - 1);
}
export default function CountUseReducer() {

    const [steps, send] = useReducer(stepReducer, 0);

    return (
        <div>
            <button onClick={() => send('up')}>Increase</button>
            <h1>Count : {steps}</h1>
            <button onClick={()=>send('down')}>Decrease</button>
        </div>
    );

}