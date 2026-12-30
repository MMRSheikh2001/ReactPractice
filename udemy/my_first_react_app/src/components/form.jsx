import { useState } from "react";

export default function Form(){

    const [name,setName]=useState("");

    const handleChange=(event)=>{

        setName(event.target.value);
    }

    return (
        <div>
            <input type="text" onChange={handleChange}/><br />
            <h1>{name}</h1>
        </div>
    );



}